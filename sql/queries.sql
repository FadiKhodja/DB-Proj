-- ============================================================
-- M'Sila Motel Management Database - Queries & Transaction
-- File: sql/queries.sql
-- ============================================================

-- Q1 (Subquery - NOT EXISTS): Clients who have never stayed at the motel
SELECT c.client_id, c.first_name, c.last_name, c.phone
FROM client c
WHERE NOT EXISTS (
    SELECT 1
    FROM stay s
    WHERE s.client_id = c.client_id
)
ORDER BY c.client_id;

-- Q2 (Multi-table JOIN): Currently active stays of foreign guests
SELECT
    c.first_name,
    c.last_name,
    c.nationality,
    c.document_number AS passport_number,
    r.room_number,
    fc.entry_point,
    s.check_in_date,
    s.expected_check_out
FROM stay s
JOIN client c         ON s.client_id = c.client_id
JOIN foreign_client fc ON c.client_id = fc.client_id
JOIN room r           ON s.room_id = r.room_id
WHERE s.status = 'ACTIVE'
ORDER BY s.check_in_date;

-- Q3 (GROUP BY / HAVING): Loyal clients with at least 2 non-cancelled stays
SELECT
    c.client_id,
    c.first_name,
    c.last_name,
    COUNT(s.stay_id) AS total_stays
FROM client c
JOIN stay s ON c.client_id = s.client_id
WHERE s.status <> 'CANCELLED'
GROUP BY c.client_id, c.first_name, c.last_name
HAVING COUNT(s.stay_id) >= 2
ORDER BY total_stays DESC, c.last_name;

-- Q4 (Outer Join - LEFT JOIN): All rooms and their number of active/completed stays
SELECT
    r.room_number,
    rt.type_name,
    r.status AS room_status,
    COUNT(s.stay_id) AS stay_count
FROM room r
JOIN room_type rt ON r.type_id = rt.type_id
LEFT JOIN stay s  ON r.room_id = s.room_id
                 AND s.status IN ('COMPLETED', 'ACTIVE')
GROUP BY r.room_number, rt.type_name, r.status
ORDER BY r.room_number;

-- Q5 (Subquery with aggregate): Rooms priced strictly above the average room type rate
SELECT
    r.room_number,
    r.floor,
    rt.type_name,
    rt.nightly_rate_dzd
FROM room r
JOIN room_type rt ON r.type_id = rt.type_id
WHERE rt.nightly_rate_dzd > (
    SELECT AVG(nightly_rate_dzd)
    FROM room_type
)
ORDER BY rt.nightly_rate_dzd DESC, r.room_number;

-- Views check (Chapter 2: External Level)
SELECT * FROM v_available_rooms ORDER BY room_number;
SELECT * FROM v_foreign_guest_registry ORDER BY client_id;

-- ============================================================
-- TRANSACTION (Chapter 3: All-or-nothing check-out & check-in)
-- ============================================================
BEGIN;

-- 1. Check out stay S0012 and mark room R008 available
UPDATE stay
SET status = 'COMPLETED',
    actual_check_out = '2026-12-19'
WHERE stay_id = 'S0012';

UPDATE room
SET status = 'AVAILABLE'
WHERE room_id = 'R008';

-- 2. Check in client C011 into room R011
INSERT INTO stay (
    stay_id, client_id, room_id, handled_by,
    check_in_date, expected_check_out, status, notes
) VALUES (
    'S0016', 'C011', 'R011', 'ST002',
    '2026-12-19', '2026-12-22', 'ACTIVE', 'Walk-in check-in'
);

UPDATE room
SET status = 'OCCUPIED'
WHERE room_id = 'R011';

COMMIT;

-- Verify active stays after transaction
SELECT * FROM v_reception_active_stays ORDER BY room_number;
