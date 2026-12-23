# Farewell Wall

A QR code sign-out register and farewell message wall for the end of a course.
Students scan a QR code, sign out with their name and Registration ID, and leave
farewell messages for the whole class or for one classmate. The organiser manages
everything from a password-protected admin area.

**Mini Project 1 · QR Code Student Sign-Out & Farewell Messages**
Built by **Manso Brima Marah** (GitHub: [Manso-prog](https://github.com/Manso-prog)).

- **Live site:** https://farewell-wall-lovat.vercel.app
- **Repository:** https://github.com/Manso-prog/farewell-wall

---

## Features

**Students**
- One class shirt on Home: everyone who signs out adds their signature to it, in one of
  three pen styles. The newest 10 show on the shirt; "See all names" lists the rest.
- Sign out with full name and Registration ID (format `F-22-53416`); the date and
  time are recorded by the server in Freetown time.
- One sign-out per Registration ID, enforced by the database.
- Leave up to 5 messages, to everyone or to a named classmate (300 characters each).
- Farewell wall with filters (All / Everyone / Classmates), refreshing every 30 seconds.
- "My pass": a farewell pass as proof of sign-out, and "Find my pass" to get it back
  on another phone (name **and** ID must match).
- Works on phones, tablets and laptops; every form validates input and shows clear errors.

**Organiser (admin)**
- Password login checked on the server; an 8-hour signed, httpOnly cookie.
- Overview with the number signed out, the event date setting and the newest names.
- Register with search, each person's signature as it shows on the shirt, CSV export (opens in Excel) and **Remove** for wrong entries.
- Hide or show any message on the public wall.
- Open or close the register.
- QR code page: a real QR code for the site's own address, full-screen mode for the
  sign-out laptop, and a clean printable page.

## Tech stack

| Part | Choice |
| --- | --- |
| Front end | Next.js 16 (App Router) + React 19, plain CSS |
| Back end | Node.js API routes inside Next.js (`app/api/…`) |
| Database | MongoDB Atlas (official Node.js driver) |
| Icons / QR | lucide-react, qrcode |
| Hosting | Vercel |
| Tests | Node.js built-in test runner (`node --test`) |

## Project structure

```
app/
  (public)/        student pages: Home, Wall, Sign out, Message, Info, My pass, Names
                   (their styles are in public.css)
  admin/           organiser pages: Overview, Register, Messages, QR code (admin.css)
  api/             the Node.js back end (see "API" below)
components/        shared UI (shirt, signature, tab bar, pass, admin table, dialogs…)
lib/
  db.js            MongoDB connection (one shared connection)
  auth.js          admin login: password check + signed cookie
  validate.js      input rules shared by the forms and the API
  api.js           browser → server calls
  signature.js     the three pen styles and how big a name can be
  http.js          shared API helpers (errors, admin check)
public/            the shirt photos (three sizes) and the fabric close-up
tests/             automated tests
```

## Running it on your computer

1. Install [Node.js](https://nodejs.org) 20 or newer.
2. Install the packages:
   ```
   npm install
   ```
3. Copy `.env.example` to `.env.local` and fill in the values:

   | Variable | What it is |
   | --- | --- |
   | `MONGODB_URI` | Connection link from MongoDB Atlas → Connect → Drivers |
   | `MONGODB_DB` | Database name (default `farewell`) |
   | `ADMIN_PASSWORD` | The admin login password |
   | `ADMIN_SECRET` | A long random string that signs the admin cookie |

   Make a random secret with:
   ```
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```
   `.env.local` is ignored by git: never commit it.
4. Start the site:
   ```
   npm run dev
   ```
   Open http://localhost:3000 (admin: http://localhost:3000/admin).

> If you see `querySrv ECONNREFUSED` or `ETIMEOUT`, your network blocks the DNS
> lookup that `mongodb+srv://` links need. Use the direct `mongodb://` link that lists
> the three servers instead (Atlas → Connect → Drivers, older driver version).

## Tests

```
npm test
```

15 tests cover the input rules (names, the `F-22-53416` ID format, message length,
odd or malicious input) and the date/time helpers (always Freetown time).
The API was also tested by hand: admin routes refuse requests without a login (401),
invalid input is rejected (400), and posting without a sign-out is refused (403).

## API

| Method | Route | Who | What it does |
| --- | --- | --- | --- |
| GET | `/api/settings` | public | Event date, open/closed, live counts |
| PATCH | `/api/settings` | admin | Set the event date, open or close the register |
| POST | `/api/signouts` | public | Sign out (one per Registration ID) |
| GET | `/api/shirt` | public | Newest 10 signatures, short names only (`?all=1` for every one) |
| GET | `/api/signouts` | admin | Full register with Registration IDs |
| DELETE | `/api/signouts/:id` | admin | Remove a sign-out (`?notes=remove` also removes its messages) |
| POST | `/api/signouts/find` | public | Get a pass back (name + ID must match) |
| GET | `/api/notes` | public | Messages on the wall (hidden ones left out) |
| GET | `/api/notes?all=1` | admin | All messages, including hidden |
| POST | `/api/notes` | signed-out student | Leave a message (max 5 per person) |
| GET | `/api/notes/mine` | public | How many messages a sign-out has posted |
| PATCH | `/api/notes/:id` | admin | Hide or show a message |
| GET / POST / DELETE | `/api/admin/session` | — | Check login / log in / log out |

## Security notes

- The admin password is only on the server (environment variable), never in the browser.
- Every input is checked again on the server; the browser's checks are only for convenience.
- Registration IDs are only returned to the admin, never shown on the public wall.
- A message's author name comes from the sign-out record, so nobody can post as someone else.
- Wrong admin passwords and failed pass look-ups are slowed down to make guessing slow.

## Deploying to Vercel

1. Push the code to GitHub.
2. On [vercel.com](https://vercel.com), **Add New → Project** and import `farewell-wall`.
3. Under **Environment Variables**, add the four values from `.env.local`.
4. In MongoDB Atlas → **Network Access**, allow `0.0.0.0/0` (Vercel has no fixed address).
5. Deploy, then open `/admin/qr` on the live site to print or show the QR code.
