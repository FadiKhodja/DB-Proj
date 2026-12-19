-- ============================================================
-- M'Sila Motel Management Database - Sample Data (PostgreSQL)
-- File: sql/data.sql
-- Note: All names, phone numbers, and documents are fictional.
-- ============================================================

-- 1. STAFF (4 rows)
INSERT INTO staff (staff_id, full_name, email, role, last_login) VALUES
('ST001', 'Khelifi Karim',    'karim.khelifi@msilamotel.dz',  'ADMIN',        '2026-12-18 08:30:00'),
('ST002', 'Boudiaf Samira',   'samira.boudiaf@msilamotel.dz', 'RECEPTIONIST', '2026-12-18 09:00:00'),
('ST003', 'Mansouri Yacine',  'yacine.mansouri@msilamotel.dz','RECEPTIONIST', '2026-12-17 18:15:00'),
('ST004', 'Ziani Meriem',     'meriem.ziani@msilamotel.dz',   'ADMIN',        '2026-12-15 14:20:00');

-- 2. ROOM_TYPE (5 rows)
INSERT INTO room_type (type_id, type_name, default_capacity, nightly_rate_dzd) VALUES
('RT001', 'SINGLE', 1, 3500.00),
('RT002', 'DOUBLE', 2, 5500.00),
('RT003', 'TRIPLE', 3, 7200.00),
('RT004', 'SUITE',  4, 9500.00),
('RT005', 'OTHER',  2, 4800.00);

-- 3. CLIENT (12 rows: 8 Algerian, 4 Foreign; C010 blacklisted; C011 & C012 have no stays)
INSERT INTO client (
    client_id, first_name, last_name, date_of_birth, place_of_birth,
    nationality, marital_status, profession, wilaya, commune, phone, address,
    document_type, document_number, is_blacklisted, blacklist_reason, is_foreign
) VALUES
('C001', 'Amel',     'Benali',    '1992-04-14', 'Setif',       'Algerian', 'SINGLE',   'Engineer',        'Setif',       'Setif',          '0550110001', 'Cite El Hidhab, Setif',          'NATIONAL_ID',     '1092041400123', FALSE, NULL, FALSE),
('C002', 'Riad',     'Haddad',    '1985-09-22', 'Algiers',     'Algerian', 'MARRIED',  'Sales Manager',   'Algiers',     'Bab Ezzouar',    '0550110002', 'Rue Didouche Mourad, Algiers',   'NATIONAL_ID',     '1085092200456', FALSE, NULL, FALSE),
('C003', 'Nadia',    'Saadi',     '1996-01-08', 'Bejaia',      'Algerian', 'SINGLE',   'Architect',       'Bejaia',      'Bejaia',         '0550110003', 'Quartier Sidi Ahmed, Bejaia',    'DRIVING_LICENSE', 'DL-06-884120',  FALSE, NULL, FALSE),
('C004', 'Sofiane',  'Toumi',     '1979-11-30', 'Constantine', 'Algerian', 'MARRIED',  'Contractor',      'Constantine', 'El Khroub',      '0550110004', 'Cite Zouaghi, Constantine',      'NATIONAL_ID',     '1079113000789', FALSE, NULL, FALSE),
('C005', 'Imene',    'Bouzid',    '1990-07-19', 'Batna',       'Algerian', 'MARRIED',  'Pharmacist',      'Batna',       'Batna',          '0550110005', 'Allee Ben Boulaid, Batna',       'NATIONAL_ID',     '1090071900321', FALSE, NULL, FALSE),
('C006', 'Mehdi',    'Trabelsi',  '1988-03-11', 'Tunis',       'Tunisian', 'MARRIED',  'Technician',      NULL,          NULL,             '0550110006', 'Hotel M Sila (Temp)',            'PASSPORT',        'TN8842109',     FALSE, NULL, TRUE),
('C007', 'Claire',   'Moreau',    '1991-06-25', 'Lyon',        'French',   'SINGLE',   'Consultant',      NULL,          NULL,             '0550110007', 'Hotel M Sila (Temp)',            'PASSPORT',        'FR2291044',     FALSE, NULL, TRUE),
('C008', 'Youssef',  'El Idrissi','1984-12-03', 'Rabat',       'Moroccan', 'MARRIED',  'Auditor',         NULL,          NULL,             '0550110008', 'Hotel M Sila (Temp)',            'PASSPORT',        'MA5571902',     FALSE, NULL, TRUE),
('C009', 'Tariq',    'Al-Mansoor','1982-02-17', 'Amman',       'Jordanian','SINGLE',   'Civil Engineer',  NULL,          NULL,             '0550110009', 'Hotel M Sila (Temp)',            'PASSPORT',        'JO7712390',     FALSE, NULL, TRUE),
('C010', 'Walid',    'Chibane',   '1987-08-05', 'Bordj Bou Arreridj', 'Algerian', 'SINGLE', 'Driver',   'BBA',         'BBA',            '0550110010', 'Cite 500 Logts, BBA',            'NATIONAL_ID',     '1087080500654', TRUE,  'Unpaid balance and room damage on 2026-10-12', FALSE),
('C011', 'Salima',   'Ferhat',    '1994-05-29', 'M Sila',      'Algerian', 'SINGLE',   'Teacher',         'M Sila',      'M Sila',         '0550110011', 'Cite Ichbilia, M Sila',          'NATIONAL_ID',     '1094052900987', FALSE, NULL, FALSE),
('C012', 'Adel',     'Rahmani',   '1998-10-12', 'Biskra',      'Algerian', 'SINGLE',   'Student',         'Biskra',      'Biskra',         '0550110012', 'Rue de la Gare, Biskra',         'NATIONAL_ID',     '1098101200111', FALSE, NULL, FALSE);

-- 4. FOREIGN_CLIENT (4 rows matching C006..C009)
INSERT INTO foreign_client (
    client_id, foreign_address, entry_point,
    passport_issue_date, passport_expiry_date, passport_authority,
    residence_card_number, visa_consulate, visa_issue_date, visa_expiry_date,
    visit_reason, visit_place
) VALUES
('C006', '14 Avenue Habib Bourguiba, Tunis',  'Oum Teboul',              '2022-05-10', '2027-05-09', 'Ministry of Interior Tunis',  NULL,          'Consulate of Algeria in Tunis',  '2026-11-01', '2027-01-30', 'Equipment maintenance', 'M Sila Industrial Zone'),
('C007', '28 Rue de la Republique, Lyon',     'Houari Boumediene Airport','2021-09-15', '2031-09-14', 'Prefecture du Rhone',        NULL,          'Consulate of Algeria in Lyon',   '2026-11-20', '2027-02-20', 'Engineering audit',     'M Sila University'),
('C008', '9 Rue Hassan II, Rabat',            'Houari Boumediene Airport','2023-01-20', '2028-01-19', 'DGSN Rabat',                 'RC-16-90412', 'Consulate of Algeria in Rabat',  '2026-10-05', '2027-01-05', 'Business consulting',   'M Sila Downtown'),
('C009', '45 Al-Madina St, Amman',            'Houari Boumediene Airport','2020-07-01', '2030-06-30', 'CSPD Amman',                 NULL,          'Embassy of Algeria in Amman',    '2026-12-01', '2027-03-01', 'Site inspection',       'Hodna Solar Project');

-- 5. ROOM (12 rows: rooms 01-12 across floors 1 and 2; R011 & R012 have no stays)
INSERT INTO room (room_id, room_number, floor, type_id, capacity, status, description) VALUES
('R001', '01', 1, 'RT001', 1, 'AVAILABLE',   'Ground-floor single room near reception'),
('R002', '02', 1, 'RT001', 1, 'AVAILABLE',   'Quiet single room facing courtyard'),
('R003', '03', 1, 'RT001', 1, 'OCCUPIED',    'Single room with desk'),
('R004', '04', 1, 'RT001', 1, 'AVAILABLE',   'Single room with balcony'),
('R005', '05', 1, 'RT002', 2, 'OCCUPIED',    'Double room with twin beds'),
('R006', '06', 1, 'RT002', 2, 'AVAILABLE',   'Double room with queen bed'),
('R007', '07', 2, 'RT002', 2, 'AVAILABLE',   'Upper-floor double room'),
('R008', '08', 2, 'RT002', 2, 'OCCUPIED',    'Upper-floor double room, corner view'),
('R009', '09', 2, 'RT004', 4, 'OCCUPIED',    'Family suite with seating area'),
('R010', '10', 2, 'RT003', 3, 'AVAILABLE',   'Triple room for small groups'),
('R011', '11', 2, 'RT004', 4, 'AVAILABLE',   'Executive suite, newly renovated'),
('R012', '12', 2, 'RT005', 2, 'MAINTENANCE', 'Accessible room under plumbing repair');

-- 6. STAY (14 rows: mix of COMPLETED, ACTIVE, RESERVED, CANCELLED)
INSERT INTO stay (
    stay_id, client_id, room_id, handled_by,
    check_in_date, expected_check_out, actual_check_out,
    status, children_under_15, notes
) VALUES
('S0001', 'C001', 'R001', 'ST002', '2026-10-02', '2026-10-05', '2026-10-05', 'COMPLETED', NULL,            'Paid in full'),
('S0002', 'C001', 'R002', 'ST002', '2026-11-10', '2026-11-13', '2026-11-13', 'COMPLETED', NULL,            'Regular guest'),
('S0003', 'C002', 'R006', 'ST003', '2026-10-15', '2026-10-18', '2026-10-18', 'COMPLETED', '1 child (age 6)', 'Family trip'),
('S0004', 'C002', 'R007', 'ST002', '2026-11-22', '2026-11-25', '2026-11-24', 'COMPLETED', NULL,            'Early checkout'),
('S0005', 'C003', 'R004', 'ST003', '2026-11-01', '2026-11-04', '2026-11-04', 'COMPLETED', NULL,            'Work visit'),
('S0006', 'C004', 'R009', 'ST001', '2026-10-20', '2026-10-24', '2026-10-24', 'COMPLETED', '2 children',    'Paid by company'),
('S0007', 'C004', 'R010', 'ST002', '2026-11-28', '2026-12-01', '2026-12-01', 'COMPLETED', NULL,            'Returned for project'),
('S0008', 'C005', 'R006', 'ST003', '2026-12-02', '2026-12-05', '2026-12-05', 'COMPLETED', NULL,            'Seminar guest'),
('S0009', 'C010', 'R001', 'ST001', '2026-10-10', '2026-10-12', '2026-10-12', 'COMPLETED', NULL,            'Incident reported - client blacklisted'),
('S0010', 'C006', 'R003', 'ST002', '2026-12-16', '2026-12-21', NULL,         'ACTIVE',    NULL,            'Foreign guest card printed'),
('S0011', 'C007', 'R005', 'ST002', '2026-12-17', '2026-12-22', NULL,         'ACTIVE',    NULL,            'Foreign guest card printed'),
('S0012', 'C008', 'R008', 'ST003', '2026-12-15', '2026-12-20', NULL,         'ACTIVE',    NULL,            'Requested late checkout'),
('S0013', 'C009', 'R009', 'ST001', '2026-12-18', '2026-12-24', NULL,         'ACTIVE',    NULL,            'Corporate reservation'),
('S0014', 'C004', 'R007', NULL,    '2026-12-26', '2026-12-29', NULL,         'RESERVED',  NULL,            'Online pre-booking'),
('S0015', 'C003', 'R010', 'ST003', '2026-12-08', '2026-12-10', NULL,         'CANCELLED', NULL,            'Client cancelled before arrival');
