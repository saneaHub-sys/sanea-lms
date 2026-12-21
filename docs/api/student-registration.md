# Student registration API (proposal)

Status: proposed by the frontend, to be agreed with the backend developer. The typed version is `frontend/src/api/contracts.ts`; change both together.

## Configuration

| Variable | Meaning |
| --- | --- |
| `VITE_API_URL` | Base URL of the backend, for example `https://api.example.com/v1` |
| `VITE_USE_MOCK_API` | `true` uses the in-memory mock. Set only in `.env.development` |
| `VITE_WHATSAPP_NUMBER` | Team WhatsApp number with country code. WhatsApp links stay hidden until it is set |

A production build without `VITE_API_URL` tells the visitor that registration is unavailable. It never pretends to succeed.

## `POST /students/register`

Header `Idempotency-Key`: unchanged when the same details are retried. The server should return the first result for a repeated key.

```json
{
  "student": {
    "fullNameEn": "Omar Ahmed",
    "fullNameAr": "عمر أحمد",
    "dateOfBirth": "2014-05-10",
    "phone": null
  },
  "parent": {
    "fullNameEn": "Ahmed Ali",
    "fullNameAr": "أحمد علي",
    "phone": "+201012345678",
    "email": "parent@example.com"
  },
  "account": { "email": "omar@example.com", "password": "…" },
  "interest": { "offerId": "mini-maker-camp", "source": "tiktok" }
}
```

Phones are E.164. `student.phone` is `null` when left empty.

`interest` records what the student chose on the landing page and which channel brought them (`?src=` or `utm_source`). Either value may be `null`. It is not an enrollment and must not grant access to any content. Treat both as untrusted text.

| Response | Body |
| --- | --- |
| Created (201) | `{ "studentId": "…", "email": "omar@example.com" }` |
| Validation failed (422) | `{ "code": "VALIDATION_FAILED", "fieldErrors": { "account.email": "EMAIL_TAKEN" } }` |
| Too many attempts (429) | none |

Field error codes: `REQUIRED`, `INVALID`, `EMAIL_TAKEN`, `STUDENT_PHONE_REQUIRED`, `STUDENT_PHONE_MATCHES_PARENT`.

## Rules the server must enforce

The form mirrors these, but the server decides (spec 4.3).

- Age comes from the date of birth on the registration date.
- Up to and including 15: `student.phone` may be `null` or equal to `parent.phone`.
- Older than 15: `student.phone` is required and must differ from `parent.phone`.
- The student email is unique. Parent phone and email may repeat across students.
