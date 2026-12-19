# M'Sila Motel Management Database (DBA Mini-Project)

**Course:** Databases (DBA) — Ing 1 AI & SS (2026–2027), ENSTA Algiers  
**Instructor:** Dr. Bendouda

## Student / Group Information

| # | Full Name | Role | GitHub ID |
|---|-----------|------|-----------|
| 1 | Khodja Fadi Mohanned | Solo Project (Requirements, EER, Schema, SQL, Queries, Transaction, Report) | `fadikhodja` |

## Mini-World Overview

This database models **M'Sila Motel** in M'Sila, Algeria. It manages:
- **Staff (`staff`)**: admins and receptionists who handle guest stays.
- **Room Types (`room_type`) & Rooms (`room`)**: rooms across floors with capacity, nightly rate (DZD), and operational status (`AVAILABLE`, `OCCUPIED`, `MAINTENANCE`).
- **Clients (`client`) & Foreign Guests (`foreign_client`)**: national and international guests, including an EER specialization (`FOREIGN_CLIENT`) storing passport, entry point, and visa information required for the police guest register.
- **Stays (`stay`)**: reservations, active stays, completed stays, and cancellations linking clients, rooms, and staff.

## Repository Structure

```text
DB-Proj/
├── README.md
├── diagrams/
│   ├── eer_diagram.drawio
│   └── eer_diagram.png
├── report/
│   └── report.pdf
└── sql/
    ├── schema.sql
    ├── data.sql
    └── queries.sql
```

## How to Run (PostgreSQL)

Run the scripts in order on an empty database:

```sql
DROP DATABASE IF EXISTS dba_project;
CREATE DATABASE dba_project;
\c dba_project
\i sql/schema.sql
\i sql/data.sql
\i sql/queries.sql
```
