# M'SILA MOTEL MANAGEMENT SYSTEM

## 20-Step Full-Stack Implementation Plan for an AI Coding Agent

You are a senior software architect and full-stack engineer.

Your task is to build a **production-ready motel management system** for a small motel located in **M'Sila, Algeria**.

The motel has many returning clients. The application must allow the motel administrator/receptionist to securely manage:

* Clients
* Client identity information
* Identity document/card photos
* Rooms/chambers
* Room availability
* Room occupancy
* Reservations/stays
* Check-ins
* Check-outs
* Client history
* Returning clients
* Administrative access
* Client registration through a mobile-friendly form

The most important domain concept is:

> **One Client can have many Stays/Orders over time.**

A returning client must NOT be duplicated. A new stay/order must be created for the existing client.

---

# TECHNOLOGY REQUIREMENTS

Use the following stack:

### Frontend

* Next.js
* TypeScript
* Tailwind CSS
* React
* App Router

### Backend

* Express.js
* TypeScript
* REST API

### Database

* MongoDB Atlas
* Mongoose

### File storage

* Cloudinary

### Architecture

* Atomic Design for UI
* Feature-oriented organization for domain logic
* REST API between Next.js and Express

Do not replace these technologies unless there is a strong technical reason and the change is explicitly justified.

---

# CORE ARCHITECTURAL PRINCIPLE

Separate the application into:

```text
Frontend
    ↓
Express REST API
    ↓
MongoDB / Cloudinary
```

The frontend must NOT communicate directly with MongoDB.

The frontend must NOT contain MongoDB credentials.

Cloudinary secrets must never be exposed to the browser.

Business-critical validation must happen on the backend.

---

# ATOMIC DESIGN REQUIREMENT

The frontend MUST use Atomic Design.

Use:

```text
components/
├── atoms/
├── molecules/
├── organisms/
├── templates/
└── pages/
```

### Atoms

Smallest reusable components:

```text
Button
Input
Label
Select
Badge
Icon
Spinner
Skeleton
Card
Text
Heading
Avatar
```

### Molecules

Combinations of atoms:

```text
FormField
SearchInput
PasswordField
FileUpload
DocumentUpload
ClientSummary
RoomStatus
Pagination
ConfirmDialog
EmptyState
DateRangePicker
```

### Organisms

Complex reusable sections:

```text
Navbar
Sidebar
AdminHeader
ClientForm
ClientTable
ClientProfile
ClientStayHistory
RoomGrid
RoomCard
RoomForm
StayForm
RegistrationForm
DashboardStats
ActiveStaysTable
RecentClientsTable
```

### Templates

Page structures:

```text
AdminLayout
DashboardTemplate
ClientManagementTemplate
ClientDetailsTemplate
RoomManagementTemplate
StayManagementTemplate
RegistrationTemplate
```

### Pages

Actual route-level composition.

Do not put all UI into giant components.

Do not create a flat components directory.

Do not put API calls directly into atoms.

---

# FEATURE ARCHITECTURE

In addition to Atomic Design, organize domain-specific code into features:

```text
features/
├── auth/
├── clients/
├── rooms/
├── stays/
└── registration/
```

A feature may contain:

```text
components/
hooks/
schemas/
types/
utils/
```

Use Atomic Design for globally reusable UI.

Use feature folders for domain-specific functionality.

---

# DATABASE DOMAIN MODEL

The minimum domain model is:

```text
Admin
Client
Room
Stay
```

The relationships are:

```text
Client 1 ──────── * Stay
Room   1 ──────── * Stay
```

Example:

```text
Client: Ahmed Benali

Stay #1
Room: 04
Check-in: October 1
Check-out: October 3

Stay #2
Room: 08
Check-in: October 20
Check-out: October 22
```

The client remains one database record.

---

# STEP 1 — INSPECT THE EXISTING PROJECT

Before writing code:

1. Inspect the entire repository.
2. Identify the existing Next.js setup.
3. Identify whether Express already exists.
4. Inspect package.json files.
5. Inspect TypeScript configuration.
6. Inspect Tailwind configuration.
7. Inspect environment files.
8. Inspect existing components.
9. Inspect existing API code.
10. Inspect existing database configuration.
11. Identify what can be reused.
12. Identify what must be refactored.

Do NOT immediately rewrite the project.

Do NOT delete existing working functionality without justification.

Create a short architecture assessment before implementation.

### Deliverable

Produce:

```text
PROJECT ASSESSMENT
CURRENT ARCHITECTURE
PROPOSED ARCHITECTURE
FILES TO KEEP
FILES TO REFACTOR
FILES TO CREATE
```

Then begin implementation.

---

# STEP 2 — ESTABLISH THE PROJECT ARCHITECTURE

Create a clean project structure.

A recommended structure is:

```text
frontend/
├── app/
├── components/
│   ├── atoms/
│   ├── molecules/
│   ├── organisms/
│   ├── templates/
│   └── pages/
├── features/
│   ├── auth/
│   ├── clients/
│   ├── rooms/
│   ├── stays/
│   └── registration/
├── hooks/
├── lib/
├── services/
├── types/
├── utils/
└── constants/
```

Backend:

```text
backend/
└── src/
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── services/
    ├── validators/
    ├── utils/
    ├── types/
    ├── app.ts
    └── server.ts
```

Keep frontend and backend clearly separated.

If the existing repository uses another reasonable monorepo structure, preserve it where appropriate rather than restructuring unnecessarily.

---

# STEP 3 — CONFIGURE ENVIRONMENT AND INFRASTRUCTURE

Set up:

### MongoDB

MongoDB Atlas connection.

### Cloudinary

Cloudinary configuration.

### Authentication secrets

JWT/session secrets as appropriate.

### API configuration

Frontend API URL.

Use environment variables.

Example conceptual variables:

```text
MONGODB_URI
CLOUDINARY_CLOUD_NAME
CLOUDINARY_API_KEY
CLOUDINARY_API_SECRET
AUTH_SECRET
NEXT_PUBLIC_API_URL
```

Never commit secrets.

Create/update:

```text
.env.example
```

with placeholder values only.

Add proper `.gitignore` rules.

### Validation

Verify:

* MongoDB connects.
* Express starts.
* Next.js starts.
* Environment variables are loaded.
* Cloudinary configuration is valid.

---

# STEP 4 — DESIGN AND IMPLEMENT THE DATABASE MODELS

Create Mongoose models.

## Admin

```text
_id
name
email/username
passwordHash
role
createdAt
updatedAt
lastLogin
```

Passwords must never be stored in plaintext.

---

## Client

Use appropriate identity information:

```text
_id
firstName
lastName
dateOfBirth
placeOfBirth
nationality
phone
address
documentType
documentNumber
documentImageUrl
documentCloudinaryPublicId
notes
createdAt
updatedAt
```

Do not create unnecessary sensitive fields.

---

## Room

```text
_id
roomNumber
name
floor
type
capacity
status
description
createdAt
updatedAt
```

Room statuses:

```text
AVAILABLE
OCCUPIED
MAINTENANCE
```

---

## Stay

```text
_id
clientId
roomId
checkIn
expectedCheckOut
actualCheckOut
status
notes
createdAt
updatedAt
```

Statuses:

```text
RESERVED
ACTIVE
COMPLETED
CANCELLED
```

Add appropriate indexes.

Especially:

```text
clientId
roomId
status
checkIn
expectedCheckOut
documentNumber
```

Use references correctly.

---

# STEP 5 — IMPLEMENT DATABASE BUSINESS RULES

Implement backend services for the domain rules.

## Rule 1 — Client uniqueness

A client should be identified primarily through:

```text
documentType + documentNumber
```

Normalize input before comparison.

For example:

* trim whitespace
* normalize casing where appropriate
* normalize accidental formatting

Prevent duplicate clients.

---

## Rule 2 — One client, many stays

Never create a new client merely because the person visits again.

Instead:

```text
Find client
    ↓
Reuse client
    ↓
Create new Stay
```

---

## Rule 3 — Historical stays

Never delete a stay merely because it ended.

Historical stays are required for client history.

---

## Rule 4 — Room occupancy

A room cannot have two overlapping active/reserved stays.

---

# STEP 6 — IMPLEMENT ADMIN AUTHENTICATION

Create secure authentication.

Admin functionality:

```text
Login
Logout
Current user
Protected routes
Protected API endpoints
```

Implement:

* password hashing
* secure authentication
* authorization middleware
* protected admin routes
* protected backend endpoints
* safe error handling

Do not expose password hashes.

Do not trust frontend authorization.

The Express API must independently verify authentication.

---

# STEP 7 — IMPLEMENT THE EXPRESS API FOUNDATION

Create:

```text
app.ts
server.ts
```

Add:

* JSON parsing
* CORS
* security middleware
* rate limiting where appropriate
* centralized error handling
* request validation
* logging
* 404 handling

Create route structure:

```text
/api/auth
/api/clients
/api/rooms
/api/stays
/api/registration
```

Use controllers and services.

Do not put all backend logic inside route files.

---

# STEP 8 — IMPLEMENT CLIENT API

Create:

```text
GET    /api/clients
POST   /api/clients
GET    /api/clients/:id
PATCH  /api/clients/:id
DELETE /api/clients/:id
```

Support:

* pagination
* search
* filtering
* sorting

Search should support:

```text
name
phone
document number
```

Never return unnecessary sensitive fields.

Handle:

* duplicate document number
* invalid IDs
* missing clients
* database errors
* validation errors

---

# STEP 9 — IMPLEMENT ROOM API

Create:

```text
GET    /api/rooms
POST   /api/rooms
GET    /api/rooms/:id
PATCH  /api/rooms/:id
DELETE /api/rooms/:id
```

Support:

* room creation
* editing
* status management
* maintenance
* availability

Do not allow unsafe room deletion when historical stays depend on the room.

If necessary, use soft deletion or mark the room inactive.

The backend must prevent invalid room states.

---

# STEP 10 — IMPLEMENT STAY / ORDER API

Create:

```text
GET    /api/stays
POST   /api/stays
GET    /api/stays/:id
PATCH  /api/stays/:id

POST   /api/stays/:id/check-in
POST   /api/stays/:id/check-out
POST   /api/stays/:id/cancel
```

When creating a stay:

1. Validate client.
2. Validate room.
3. Validate dates.
4. Check room availability.
5. Detect overlapping stays.
6. Create stay.
7. Update room state appropriately.

The backend must perform these checks.

---

# STEP 11 — IMPLEMENT DOUBLE-BOOKING PROTECTION

This is one of the most important steps.

Before assigning a room:

Check whether another stay overlaps.

Conceptually:

```text
existing.checkIn < requested.checkOut
AND
existing.expectedCheckOut > requested.checkIn
```

If overlap exists:

```text
Reject request
```

Return a clear error.

Do not rely on frontend room status.

Consider race conditions and MongoDB transaction/atomic approaches where appropriate.

The final implementation must make it difficult or impossible for two simultaneous requests to assign the same room.

---

# STEP 12 — IMPLEMENT CHECK-IN / CHECK-OUT LIFECYCLE

Implement:

```text
RESERVED
    ↓
ACTIVE
    ↓
COMPLETED
```

Also:

```text
RESERVED → CANCELLED
```

When checking in:

* verify room
* verify client
* verify reservation
* mark stay ACTIVE
* ensure room is occupied

When checking out:

* set actualCheckOut
* set stay COMPLETED
* release the room if no other stay requires it

Never delete historical data.

---

# STEP 13 — IMPLEMENT CLOUDINARY DOCUMENT UPLOAD

Implement secure document image upload.

Workflow:

```text
Client registration
      ↓
Validate file
      ↓
Upload to Cloudinary
      ↓
Receive URL/public ID
      ↓
Store references in Client
```

Validate:

* MIME type
* file extension
* maximum size
* upload errors

Do not store image binaries inside MongoDB.

Do not expose Cloudinary API secrets.

Implement cleanup if a database operation fails after an upload.

Avoid orphaned Cloudinary files where practical.

---

# STEP 14 — IMPLEMENT THE PUBLIC REGISTRATION FORM

Create a mobile-first registration form.

Fields:

```text
First name
Last name
Date of birth
Place of birth
Nationality
Phone
Address
Document type
Document number
Document photo
Room
Check-in
Expected check-out
```

The form must have:

* client-side validation
* server-side validation
* loading states
* upload progress if practical
* success state
* error state
* duplicate-client handling

The client should be able to complete the form comfortably from a smartphone.

---

# STEP 15 — IMPLEMENT RETURNING CLIENT LOGIC

This is a critical user flow.

When the registration form is submitted:

### Scenario A — New client

```text
Submit form
    ↓
Search document number
    ↓
No client found
    ↓
Create Client
    ↓
Upload document
    ↓
Create Stay
    ↓
Assign Room
    ↓
Success
```

### Scenario B — Existing client

```text
Submit form
    ↓
Search document number
    ↓
Existing client found
    ↓
DO NOT create duplicate
    ↓
Create NEW Stay
    ↓
Assign requested Room
    ↓
Preserve existing client information
    ↓
Success
```

The existing client record must remain the source of truth.

If the submitted information differs from the existing client:

Do NOT silently overwrite it.

Instead, provide an appropriate mechanism for:

* administrator review
* explicit client update
* or keeping existing information unchanged

---

# STEP 16 — BUILD THE ADMIN DASHBOARD

Create the main dashboard.

Display:

```text
Total Clients
Occupied Rooms
Available Rooms
Maintenance Rooms
Active Stays
Today's Check-ins
Today's Check-outs
Recent Clients
Recent Stays
```

Create reusable Atomic Design components.

For example:

```text
DashboardTemplate
    ↓
DashboardStats
    ↓
StatCard
    ↓
Card + Heading + Text
```

Room overview:

```text
RoomGrid
    ↓
RoomCard
    ↓
RoomStatus
    ↓
Badge
```

Use real backend data.

Do not leave mock data as the final implementation.

---

# STEP 17 — BUILD CLIENT AND ROOM MANAGEMENT UI

Create:

## Clients page

Features:

* search
* pagination
* filters
* client table
* add client
* edit client
* delete client
* view client

## Client details

Show:

```text
Client Information
Document
Current Stay
Stay History
```

## Rooms page

Show a visual grid:

```text
Room 01
AVAILABLE

Room 02
OCCUPIED
Ahmed Benali

Room 03
MAINTENANCE
```

Clicking a room should provide relevant information/actions.

Use Atomic Design components.

---

# STEP 18 — BUILD STAY MANAGEMENT UI

Create stay management screens.

Administrator should be able to:

* create stay
* assign room
* reserve room
* check in
* check out
* cancel stay
* view active stays
* view historical stays

Display:

```text
Client
Room
Check-in
Expected Check-out
Actual Check-out
Status
```

Use confirmation dialogs for destructive or important operations.

Example:

```text
Are you sure you want to check out Ahmed Benali
from Room 04?
```

Use reusable:

```text
ConfirmDialog
StatusBadge
DateDisplay
ClientSummary
RoomSummary
```

---

# STEP 19 — SECURITY, UX, VALIDATION AND TESTING

Perform a complete security and quality pass.

## Security

Verify:

* authentication
* authorization
* password hashing
* CORS
* rate limiting
* input validation
* NoSQL injection protection
* secure file upload
* secure environment variables
* safe errors
* no secrets in frontend
* no sensitive logs

## UX

Verify:

* mobile registration form
* desktop admin dashboard
* loading states
* empty states
* error states
* confirmation dialogs
* responsive tables
* accessible forms
* keyboard accessibility where practical

## Validation

Test:

### New client

Creates:

```text
Client
+
Stay
+
Occupied Room
```

### Returning client

Creates:

```text
New Stay
```

but NOT:

```text
New Client
```

### Duplicate document

Must be rejected or matched to the existing client.

### Double booking

Must be rejected.

### Checkout

Must release the room.

### Authentication

Unauthenticated users cannot access admin functionality.

### Invalid upload

Rejected safely.

### Invalid dates

Rejected.

### Database failures

Handled safely.

---

# STEP 20 — FINAL INTEGRATION, REFACTORING AND DELIVERY

Perform a complete final pass.

Run:

```text
TypeScript
Lint
Tests
Build
```

Fix all errors.

Check for:

* duplicated components
* duplicated business logic
* unused code
* dead files
* incorrect imports
* bad naming
* missing loading states
* missing error states
* insecure endpoints
* unprotected routes
* unnecessary API requests
* N+1 database queries
* missing database indexes
* broken responsive layouts

Verify the Atomic Design hierarchy.

Verify:

```text
Atoms
↓
Molecules
↓
Organisms
↓
Templates
↓
Pages
```

Verify the feature structure:

```text
auth
clients
rooms
stays
registration
```

Verify backend structure:

```text
routes
controllers
services
models
validators
middleware
```

---

# FINAL USER FLOWS THAT MUST WORK

The final application MUST successfully support these flows.

## FLOW 1 — Admin login

```text
Admin
 ↓
Login
 ↓
Authenticated
 ↓
Dashboard
```

---

## FLOW 2 — New client

```text
Client opens registration form
 ↓
Fills personal information
 ↓
Uploads ID/card
 ↓
Chooses room
 ↓
Chooses dates
 ↓
Submits
 ↓
Backend validates
 ↓
Client created
 ↓
Document uploaded
 ↓
Stay created
 ↓
Room occupied
 ↓
Admin sees client
```

---

## FLOW 3 — Returning client

```text
Client opens registration form
 ↓
Enters existing document number
 ↓
Backend finds existing client
 ↓
Existing client reused
 ↓
NO duplicate client
 ↓
New Stay created
 ↓
New room assigned
 ↓
Room occupied
 ↓
Client history now contains another stay
```

---

## FLOW 4 — Checkout

```text
Admin opens active stay
 ↓
Check Out
 ↓
Stay becomes COMPLETED
 ↓
actualCheckOut recorded
 ↓
Room becomes AVAILABLE
 ↓
Client history preserved
```

---

## FLOW 5 — Room management

```text
Admin
 ↓
Rooms
 ↓
See all rooms
 ↓
AVAILABLE / OCCUPIED / MAINTENANCE
 ↓
Open occupied room
 ↓
See current client
 ↓
See current stay
```

---

# IMPORTANT ENGINEERING RULES

Follow these rules throughout the entire project.

### 1. Do not over-engineer

This is a small motel management system.

Prefer simple, maintainable solutions over unnecessary enterprise complexity.

### 2. Do not under-engineer

This application handles identity information and real room occupancy.

Security and data integrity are critical.

### 3. Backend is authoritative

Never trust frontend validation for:

* authentication
* authorization
* room availability
* duplicate detection
* stay creation
* document uniqueness

### 4. Client and Stay are different entities

Never put:

```text
roomId
currentStay
checkIn
```

as the permanent source of truth on the Client model.

Use Stay.

### 5. Preserve history

Never destroy historical stay data merely because a client checked out.

### 6. Returning clients must be first-class

The system is specifically designed for returning clients.

### 7. Do not duplicate UI

Use Atomic Design.

### 8. Do not create giant components

Break complex pages into organisms and molecules.

### 9. Keep domain logic out of UI primitives

Atoms should not know about MongoDB, rooms, clients, or stays.

### 10. Keep secrets server-side

Never expose:

```text
MongoDB URI
Cloudinary API secret
authentication secrets
password hashes
```

to the browser.

---

# DEFINITION OF DONE

The project is considered complete ONLY when:

* The application builds successfully.
* TypeScript passes.
* Lint passes.
* Tests pass.
* MongoDB integration works.
* Cloudinary integration works.
* Admin authentication works.
* Protected routes work.
* Client CRUD works.
* Room CRUD works.
* Stay management works.
* Check-in works.
* Check-out works.
* Room oc

