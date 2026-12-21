# SANA3 | صانع — Learning Management Platform (MVP)

SANA3 is an Arabic-first learning platform for structured educational programs: videos, learning materials, lesson quizzes, practical tasks, module assessments, semester graduation projects, live sessions and certificates.

The full MVP specification is in [`docs/SANA3_MVP_Functional_Requirements_Frontend_Specification.pdf`](docs/SANA3_MVP_Functional_Requirements_Frontend_Specification.pdf) (v0.1, discovery decisions through 13 December 2026).

## Key decisions

- **Frontend:** React + Vite (confirmed)
- **Backend:** not yet confirmed; keep implementation technology-neutral
- **Language:** Arabic-first, RTL mandatory; data model supports Arabic and English content
- **Learning hierarchy:** Program → Semester → Module → Lesson (sequential, no branching)

## MVP scope

Included:
- Email/password login, password reset, student and parent contact data
- Manual payment evidence upload with human review by Operations Managers
- Sequential programs, semesters, modules and lessons with progression rules
- Quizzes, assessments, task submissions, instructor grading and revision
- Individual semester graduation projects
- Module, semester and program PDF certificates with verification links/codes
- Zoom integration target with external-link fallback

Not included: parent portal, online payment gateway, mandatory email verification, branching paths, team graduation projects, Google Meet embedding, video watch-time enforcement.

## Roles

Student · Instructor / Co-instructor · Program Lead · Operations Manager

## Repository layout

```
docs/       Product specification and API contracts
frontend/   React + Vite app: landing page and student registration
```

`backend/` will be added once the backend technology is confirmed.

## Run the frontend

Needs Node.js 22 or newer.

```
cd frontend
npm install
npm run dev      # http://localhost:5173
npm test
npm run build
```

In development, registration uses an in-memory mock: no real account is created, and a reload clears it. Use `taken@example.com` to see the duplicate-email error. Camps, programs, prices and dates shown on the site live in `frontend/src/data/offers.ts`. Add `?src=tiktok` (or any channel name) to links you share, so each registration records where it came from. To connect a real backend, see [`docs/api/student-registration.md`](docs/api/student-registration.md).
