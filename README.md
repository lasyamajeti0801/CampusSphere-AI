# CampusSphere AI

CampusSphere AI is an end-to-end, AI-assisted University Campus Operating System built with a modular Node.js backend, native SQLite persistence (`node:sqlite`), and a responsive Single-Page Application (SPA) frontend.

## Architecture

- **Backend (`server/`)**: Modular HTTP API server with SQL migrations, repository data-access layer, domain services, HMAC authentication, and RBAC middleware.
- **Database (`server/migrations/`)**: Versioned, idempotent SQLite schema migrations across all 25 campus domains.
- **Frontend (`frontend/`)**: Zero-dependency ES Module SPA featuring accessible UI components, dynamic hash routing, and domain-specific workspaces.
- **Tests (`tests/`)**: Unit, schema, integration, performance, edge-case, and security/accessibility test suites powered by `node:test`.

## Getting Started

```bash
# Run database migrations
npm run migrate

# Start the CampusSphere AI server
npm start

# Run lint & automated tests
npm run lint
npm test
```

## Functional Modules (25)

1. Authentication & Identity (`auth`)
2. Role-Based Access Control (`rbac`)
3. Student & Faculty Profiles (`profiles`)
4. Academic Departments & Programs (`departments`)
5. Course Catalog & Prerequisites (`courses`)
6. Term Scheduling & Sections (`sections`)
7. Registration & Waitlist Engine (`enrollment`)
8. Smart Attendance Tracking (`attendance`)
9. Assignments & Rubric Submissions (`assignments`)
10. Gradebook & GPA Analytics (`gradebook`)
11. AI Academic Advisor (`ai-advisor`)
12. AI Study Assistant & Tutor (`ai-tutor`)
13. Learning Materials & LMS Content (`lms-content`)
14. Campus Forums & Discussions (`discussions`)
15. Real-Time Messaging & Announcements (`messaging`)
16. Notification Center & Digest (`notifications`)
17. Unified Academic Calendar (`calendar`)
18. Campus Events & Clubs (`events`)
19. Digital Library & Reservations (`library`)
20. Campus Housing & Dining (`housing`)
21. Tuition Billing, Aid & Payments (`finance`)
22. Career Services & Internships (`career`)
23. Research Labs & Grants (`research`)
24. Institutional Retention Analytics (`analytics`)
25. System Admin & AI Governance (`admin`)
