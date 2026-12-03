# Ready4Hire

A web app for students and job seekers: upload a PDF resume to get an LLM-generated ATS score with missing sections and suggestions, then practise an eight-question mock interview based on that resume and receive written feedback.

![React](https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=mongodb&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase%20Authentication-FFCA28?style=flat&logo=firebase&logoColor=black)
![Groq API](https://img.shields.io/badge/Groq%20API-F55036?style=flat)
![Status](https://img.shields.io/badge/status-prototype-orange?style=flat)

**Live demo:** https://ready4hire-app.vercel.app

## Overview

Ready4Hire is a React + Express application. Users sign in with Firebase Authentication (email/password or Google). The Express API verifies the Firebase ID token, extracts text from an uploaded PDF resume with `pdfjs-dist`, and sends it to the Groq API (`llama-3.1-8b-instant`), which returns structured resume data and an ATS score. The saved resume then seeds a mock interview: the model asks one question at a time, adapts to the previous answer, and after eight questions writes a feedback report. Resumes and interview transcripts are stored in MongoDB per user.

The deployed frontend is built to call a separately hosted API on Render. That API did not respond when this README was reviewed, so sign-in, resume analysis and interviews may not work on the live demo. The public pages load without it.

The app credits Smit Prajapati and Om Patel as its creators. See [Credits](#credits).

## Features

- **Sign-in:** Firebase email/password and Google sign-in (popup). The client creates a matching MongoDB profile through `POST /api/users/create` on first sign-in.
- **Protected API:** `middlewares/auth.js` verifies the Firebase ID token with the Firebase Admin SDK on every resume and interview route. Resume and interview queries are filtered by the user's Firebase UID, and interview routes check ownership.
- **Resume analysis:** PDF-only upload (Multer), text extraction with `pdfjs-dist`, and a Groq prompt that returns name, email, skills, projects, education, experience, an ATS score (0 to 100), missing sections and suggestions. The server cleans the JSON, normalises fields, and uses a heuristic score if the model's score is missing or 0. The uploaded file is deleted after processing.
- **Adaptive mock interview:** The first question comes from the stored resume. Each answer is saved and the next question is generated from the transcript so far (simpler after weak answers, deeper after strong ones). After eight questions the model writes feedback with a pass/fail verdict, strengths, weaknesses, a 0 to 10 score and improvement tips.
- **Voice mode:** Questions are read aloud with the browser's speech synthesis, and spoken answers are transcribed with the Web Speech API and sent after five seconds of silence.
- **Profile history:** Lists the user's past resume analyses (with average ATS score) and interviews with their feedback.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, Vite 7, React Router 7, Tailwind CSS 4, Axios, react-icons |
| Authentication | Firebase Authentication (client SDK), Firebase Admin SDK (server-side token verification) |
| Backend | Node.js, Express 5, Multer (uploads), pdfjs-dist (PDF text extraction) |
| AI | Groq API through `groq-sdk`, model `llama-3.1-8b-instant` |
| Database | MongoDB with Mongoose (`User`, `Resume`, `InterviewLog`) |
| Voice | Web Speech API (browser speech synthesis and recognition) |
| Hosting | Frontend on Vercel (`client/vercel.json` SPA rewrite); the deployed bundle calls a separately hosted API on Render |

## Architecture

```mermaid
flowchart LR
    UI["React client (client/src)"] -->|"email/password or Google"| FB["Firebase Authentication"]
    UI -->|"Bearer ID token"| API["Express API (server/server.js)"]
    API --> UR["routes/userRoutes.js"]
    API --> AUTH["middlewares/auth.js (firebase-admin)"]
    AUTH --> RR["routes/resumeRoutes.js"]
    AUTH --> IR["routes/InterviewRoutes.js"]
    RR --> PDF["pdfjs-dist text extraction"]
    RR --> GROQ["Groq API (llama-3.1-8b-instant)"]
    IR --> GROQ
    UR --> DB[("MongoDB")]
    RR --> DB
    IR --> DB
```

## Project Structure

```text
Ready4Hire/
├── client/                        React + Vite frontend
│   ├── src/
│   │   ├── App.jsx                Routes: public pages, /login, /signup, protected /resume, /interview, /profile
│   │   ├── config/firebase.js     Firebase client init from VITE_FIREBASE_* variables
│   │   ├── context/AuthContext.jsx  Firebase auth state and MongoDB profile lookup
│   │   ├── components/            ProtectedRoute, SiteShell layout, small UI components
│   │   ├── pages/                 Home, Landing, HowItWorks, Login, Signup, Resume, Interview, Profile
│   │   └── utils/authErrors.js    User-facing auth error messages
│   ├── vercel.json                SPA rewrite for Vercel
│   └── .env.example               Client environment variables
├── server/                        Express API
│   ├── server.js                  Entry point, CORS, route mounting, PORT
│   ├── config/                    db.js (Mongoose), groq.js (Groq client), gemini.js (not used)
│   ├── middlewares/               auth.js (Firebase token check), upload.js (Multer, PDF only)
│   ├── models/                    User.js, Resume.js, InterviewLog.js
│   ├── routes/                    userRoutes.js, resumeRoutes.js, InterviewRoutes.js
│   └── .env.example               Server environment variables
├── docs/                          Setup guides and auth-migration notes (partly outdated, see below)
├── footer.xml                     Footer design draft, not used by the app
└── package.json                   Root dependencies (pdf-parse, fs) that the app does not use
```

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+ (required by Vite 7) and npm
- MongoDB, local or Atlas
- A Firebase project with the **Email/Password** and **Google** sign-in providers enabled, plus a service-account key (Project settings > Service accounts)
- A Groq API key

### Installation

```bash
git clone https://github.com/parthu0030/Ready4Hire.git
cd Ready4Hire

cd server && npm install
cd ../client && npm install
```

No lockfiles are committed (`package-lock.json` is in `.gitignore`), so `npm install` resolves the newest versions allowed by the `^` ranges.

### Environment Variables

Copy `server/.env.example` to `server/.env` and `client/.env.example` to `client/.env`.

**Server (`server/.env`)**

| Variable | Required | Description |
| --- | --- | --- |
| `PORT` | No | API port. Defaults to `3000`. |
| `MONGO_URI` | Yes | MongoDB connection string. The server exits if the connection fails. |
| `GROQ_API_KEY` | Yes | Groq API key. Checked when a resume or interview route is first called. |
| `FIREBASE_ADMIN_SDK` | Yes, unless `server/serviceAccountKey.json` exists | Firebase service-account JSON on one line. If `server/serviceAccountKey.json` (gitignored) exists, it is used instead. The server will not start without one of the two. |
| `GEMINI_API_KEY` | No | Only read by `config/gemini.js`, which nothing imports. |

**Client (`client/.env`)**

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_BACKEND_URL` | No | API base URL. Defaults to `http://localhost:3000`. |
| `VITE_FIREBASE_API_KEY` | Yes | Firebase web app config. |
| `VITE_FIREBASE_AUTH_DOMAIN` | Yes | Firebase web app config. |
| `VITE_FIREBASE_PROJECT_ID` | Yes | Firebase web app config. |
| `VITE_FIREBASE_STORAGE_BUCKET` | Yes | Firebase web app config. |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Yes | Firebase web app config. |
| `VITE_FIREBASE_APP_ID` | Yes | Firebase web app config. |

### Run locally

```bash
# Terminal 1: API on http://localhost:3000
cd server
npm run dev        # nodemon server.js (use `npm start` for plain node)

# Terminal 2: frontend on http://localhost:5173
cd client
npm run dev
```

Other client scripts: `npm run build`, `npm run preview`, `npm run lint`.

### More setup detail

The guides in `docs/` were written while authentication moved from phone OTP to Email/Password and Google sign-in. Each starts with a note on what is outdated.

- [docs/QUICK_START.md](docs/QUICK_START.md): short setup walkthrough
- [docs/FIREBASE_AUTH_SETUP.md](docs/FIREBASE_AUTH_SETUP.md): creating the Firebase project and credentials
- [docs/SETUP_CHECKLIST.md](docs/SETUP_CHECKLIST.md): step-by-step checklist
- [docs/AUTH_MIGRATION_GUIDE.md](docs/AUTH_MIGRATION_GUIDE.md), [docs/IMPLEMENTATION_SUMMARY.md](docs/IMPLEMENTATION_SUMMARY.md), [docs/FILES_REFERENCE.md](docs/FILES_REFERENCE.md): historical notes on the auth migration

## API Reference

All routes except `GET /` need an `Authorization: Bearer <Firebase ID token>` header.

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/` | Health text: `AI Career Coach API is running...` |
| POST | `/api/users/create` | Create the MongoDB profile `{ uid, name, email }`. `uid` must match the token. Returns the existing profile if there is one. |
| GET | `/api/users/:uid` | Get the profile for `uid` (403 if it is not the caller's UID, 404 if missing). |
| POST | `/api/resume/upload` | Multipart field `resume` (PDF). Extracts text, analyses it with Groq, saves and returns the `Resume` document. |
| GET | `/api/resume/user` | The caller's resumes, newest first. |
| POST | `/api/interview/start` | Body `{ resumeId, domain }`. Returns `{ interviewId, question }`. |
| POST | `/api/interview/answer` | Body `{ interviewId, answer }`. Returns `{ question }`, or `{ done: true, feedback }` after the eighth question. |
| GET | `/api/interview/user` | The caller's interviews, newest first, with resume name and skills populated. |

Example:

```bash
curl -X POST http://localhost:3000/api/interview/start \
  -H "Authorization: Bearer <firebase-id-token>" \
  -H "Content-Type: application/json" \
  -d '{"resumeId":"<resume _id>","domain":"Web Development"}'
```

```json
{ "interviewId": "<InterviewLog _id>", "question": "<first question generated from the resume>" }
```

## Testing

No automated tests yet. `npm run lint` in `client/` currently reports one error (`react-hooks/set-state-in-effect` in `Interview.jsx`) and one warning.

## Screenshots

Screenshots to be added:

- [ ] Home page with the main calls to action (`docs/screenshots/home.png`)
- [ ] Login page with email/password form and Google button (`docs/screenshots/login.png`)
- [ ] Resume analysis result with ATS score, missing sections and suggestions (`docs/screenshots/resume-analysis.png`)
- [ ] Mock interview chat in progress, with the voice mode toggle (`docs/screenshots/interview-chat.png`)
- [ ] Interview feedback card with score and pass/fail verdict (`docs/screenshots/interview-feedback.png`)
- [ ] Profile page with resume and interview history (`docs/screenshots/profile.png`)

## Limitations / Known Issues

- The client stores the Firebase ID token in `localStorage` at sign-in and reuses it. Firebase ID tokens expire after one hour, so API calls can fail with 401 until the page is reloaded.
- The interview prompts call `.join()` on arrays of objects, so projects, education and experience reach the model as `[object Object]` (`server/routes/InterviewRoutes.js`, lines 37 to 39 and 163). Questions are effectively based on name, skills and domain.
- The interview domain is fixed to "Web Development" in the client (`client/src/pages/Interview.jsx`, line 113).
- The score and pass/fail shown on the feedback card are parsed from free text with simple string matching (`Interview.jsx`, lines 137 to 145), so they can disagree with the written feedback. The progress panel shows "~7" questions while the server asks eight.
- Voice mode needs a browser with the Web Speech API (Chrome or Edge). Support is not checked before use.
- Resume text is sent to the third-party Groq API.
- CORS allows any origin, uploads have no size limit, and there is no rate limiting.
- The Gemini client (`server/config/gemini.js`), the `@google/genai`, `@google/generative-ai` and `mongodb` packages, and the root `package.json` dependencies are unused. `client/src.zip` is an old snapshot of `client/src`, and `client/src/pages/Interview.jsx.bak` is a backup copy.
- The footer's Privacy Policy, Terms of Service and Contact Support entries are placeholder buttons, and the Home page preview cards show sample content.

## Roadmap

- Get a fresh token with `getIdToken()` before each API call instead of reading `localStorage`.
- Let users pick the interview domain.
- Pass structured resume fields into the interview prompts.
- Ask the model for the final score and verdict as JSON instead of parsing text.
- Restrict CORS to the deployed frontend and add an upload size limit.
- Remove unused dependencies and leftover files, and add API tests.

## Contributing

Fork the repository, create a feature branch, and open a pull request describing the change. For larger changes, please open an issue first.

## Credits

The app footer and the original repository, [smitprajapati0301/Ready4Hire](https://github.com/smitprajapati0301/Ready4Hire), credit Smit Prajapati and Om Patel as the creators of Ready4Hire. This repository is maintained by Parth Panchal.

## License

No license has been selected yet, so all rights are reserved by the authors. Please open an issue before reusing this code.

---

Maintained by **Parth Panchal** · [GitHub](https://github.com/parthu0030) · [LinkedIn](https://www.linkedin.com/in/panchal-parth-5414b6320)
