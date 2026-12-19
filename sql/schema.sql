-- ============================================================
-- M'Sila Motel Management Database - Schema (PostgreSQL)
-- File: sql/schema.sql
-- ============================================================

-- 1. STAFF (no foreign keys)
CREATE TABLE staff (
    staff_id    VARCHAR(6)   PRIMARY KEY,
    full_name   VARCHAR(80)  NOT NULL,
    email       VARCHAR(100) NOT NULL UNIQUE,
    role        VARCHAR(20)  NOT NULL DEFAULT 'RECEPTIONIST'
                             CHECK (role IN ('ADMIN', 'RECEPTIONIST')),
    last_login  TIMESTAMP
);

-- 2. ROOM_TYPE (no foreign keys; extracted from ROOM for 3NF)
CREATE TABLE room_type (
    type_id           VARCHAR(6)    PRIMARY KEY,
    type_name         VARCHAR(20)   NOT NULL UNIQUE
                                    CHECK (type_name IN ('SINGLE', 'DOUBLE', 'TRIPLE', 'SUITE', 'OTHER')),
    default_capacity  INT           NOT NULL CHECK (default_capacity BETWEEN 1 AND 10),
    nightly_rate_dzd  DECIMAL(10,2) NOT NULL CHECK (nightly_rate_dzd > 0)
);

-- 3. CLIENT (supertype; no foreign keys)
CREATE TABLE client (
    client_id        VARCHAR(6)   PRIMARY KEY,
    first_name       VARCHAR(60)  NOT NULL,
    last_name        VARCHAR(60)  NOT NULL,
    date_of_birth    DATE,
    place_of_birth   VARCHAR(100),
    nationality      VARCHAR(60)  NOT NULL DEFAULT 'Algerian',
    marital_status   VARCHAR(15)  DEFAULT 'SINGLE'
                                  CHECK (marital_status IN ('SINGLE', 'MARRIED', 'DIVORCED', 'WIDOWED')),
    profession       VARCHAR(80),
    wilaya           VARCHAR(60),
    commune          VARCHAR(60),
    phone            VARCHAR(25),
    address          VARCHAR(200),
    document_type    VARCHAR(20)  NOT NULL
                                  CHECK (document_type IN ('NATIONAL_ID', 'PASSPORT', 'DRIVING_LICENSE', 'RESIDENCE_CARD', 'OTHER')),
    document_number  VARCHAR(50)  NOT NULL,
    is_blacklisted   BOOLEAN      NOT NULL DEFAULT FALSE,
    blacklist_reason VARCHAR(250),
    is_foreign       BOOLEAN      NOT NULL DEFAULT FALSE,
    UNIQUE (document_type, document_number)
);

-- 4. FOREIGN_CLIENT (EER subtype of CLIENT; FK is also PK)
CREATE TABLE foreign_client (
    client_id              VARCHAR(6)   PRIMARY KEY,
    foreign_address        VARCHAR(200) NOT NULL,
    entry_point            VARCHAR(100) NOT NULL,
    passport_issue_date    DATE,
    passport_expiry_date   DATE,
    passport_authority     VARCHAR(100),
    residence_card_number  VARCHAR(60),
    visa_consulate         VARCHAR(100),
    visa_issue_date        DATE,
    visa_expiry_date       DATE,
    visit_reason           VARCHAR(150),
    visit_place            VARCHAR(150),
    FOREIGN KEY (client_id) REFERENCES client(client_id) ON DELETE CASCADE,
    CHECK (passport_issue_date IS NULL OR passport_expiry_date IS NULL OR passport_expiry_date > passport_issue_date),
    CHECK (visa_issue_date IS NULL OR visa_expiry_date IS NULL OR visa_expiry_date >= visa_issue_date)
);

-- 5. ROOM (refers to ROOM_TYPE)
CREATE TABLE room (
    room_id      VARCHAR(6)   PRIMARY KEY,
    room_number  VARCHAR(10)  NOT NULL UNIQUE,
    floor        INT          NOT NULL DEFAULT 1 CHECK (floor BETWEEN 0 AND 50),
    type_id      VARCHAR(6)   NOT NULL,
    capacity     INT          NOT NULL CHECK (capacity BETWEEN 1 AND 10),
    status       VARCHAR(15)  NOT NULL DEFAULT 'AVAILABLE'
                              CHECK (status IN ('AVAILABLE', 'OCCUPIED', 'MAINTENANCE')),
    description  VARCHAR(250),
    FOREIGN KEY (type_id) REFERENCES room_type(type_id) ON DELETE RESTRICT
);

-- 6. STAY (refers to CLIENT, ROOM, STAFF)
CREATE TABLE stay (
    stay_id             VARCHAR(8)   PRIMARY KEY,
    client_id           VARCHAR(6)   NOT NULL,
    room_id             VARCHAR(6)   NOT NULL,
    handled_by          VARCHAR(6),
    check_in_date       DATE         NOT NULL,
    expected_check_out  DATE         NOT NULL,
    actual_check_out    DATE,
    status              VARCHAR(15)  NOT NULL DEFAULT 'RESERVED'
                                     CHECK (status IN ('RESERVED', 'ACTIVE', 'COMPLETED', 'CANCELLED')),
    children_under_15   VARCHAR(200),
    notes               VARCHAR(300),
    FOREIGN KEY (client_id)  REFERENCES client(client_id) ON DELETE RESTRICT,
    FOREIGN KEY (room_id)    REFERENCES room(room_id)     ON DELETE RESTRICT,
    FOREIGN KEY (handled_by) REFERENCES staff(staff_id)   ON DELETE SET NULL,
    CHECK (expected_check_out > check_in_date),
    CHECK (actual_check_out IS NULL OR actual_check_out >= check_in_date)
);

-- ============================================================
-- INDEXES (Chapter 2: Internal Level)
-- ============================================================
CREATE INDEX idx_room_status   ON room(status);
CREATE INDEX idx_client_name   ON client(last_name, first_name);
CREATE INDEX idx_stay_dates    ON stay(check_in_date, expected_check_out);
CREATE INDEX idx_stay_status   ON stay(status);

-- ============================================================
-- VIEWS (Chapter 2: External Level - one per user role)
-- ============================================================

-- View 1 (Receptionist): current active and reserved stays
CREATE VIEW v_reception_active_stays AS
SELECT
    s.stay_id,
    c.first_name || ' ' || c.last_name AS client_name,
    c.phone,
    r.room_number,
    rt.type_name,
    s.check_in_date,
    s.expected_check_out,
    s.status
FROM stay s
JOIN client c     ON s.client_id = c.client_id
JOIN room r       ON s.room_id = r.room_id
JOIN room_type rt ON r.type_id = rt.type_id
WHERE s.status IN ('ACTIVE', 'RESERVED');

-- View 2 (Guest / Booking Desk): available rooms with pricing
CREATE VIEW v_available_rooms AS
SELECT
    r.room_id,
    r.room_number,
    r.floor,
    rt.type_name,
    r.capacity,
    rt.nightly_rate_dzd,
    r.description
FROM room r
JOIN room_type rt ON r.type_id = rt.type_id
WHERE r.status = 'AVAILABLE';

-- View 3 (Manager / Police Registry): foreign guest registration details
CREATE VIEW v_foreign_guest_registry AS
SELECT
    c.client_id,
    c.first_name,
    c.last_name,
    c.nationality,
    c.document_number AS passport_number,
    fc.entry_point,
    fc.visa_consulate,
    fc.visa_expiry_date,
    fc.visit_reason,
    s.room_id,
    s.check_in_date,
    s.expected_check_out,
    s.status AS stay_status
FROM client c
JOIN foreign_client fc ON c.client_id = fc.client_id
LEFT JOIN stay s       ON c.client_id = s.client_id;
