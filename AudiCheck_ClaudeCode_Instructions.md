# AudiCheck — Build Instructions for Claude Code

## Project Overview

AudiCheck is a web app where users upload a presentation file and preview how it will look projected on a specific university auditorium screen. The simulation accounts for each auditorium's projector model, lamp output, screen surface, and ambient lighting — applying a venue-specific color transformation to each slide so users can identify readability problems before presenting.

A volunteer program allows contributors to onboard new auditoriums by photographing a standardized color calibration chart projected in their room. The backend derives a color transformation matrix from those photos and adds the auditorium to the database.

---

## Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite + Tailwind CSS + React Router |
| UI components | shadcn/ui |
| File upload | react-dropzone |
| PDF rendering | pdf.js (client-side) |
| Backend | Python + FastAPI |
| Image processing | Pillow + NumPy + OpenCV |
| Database & Storage | Supabase (Postgres + Storage) |
| Frontend deployment | Vercel |
| Backend deployment | Railway |

---

## Repo Structure

```
audicheck/
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Landing.tsx
│   │   │   ├── App.tsx
│   │   │   ├── Auditoriums.tsx
│   │   │   └── Volunteer.tsx
│   │   ├── components/
│   │   ├── lib/
│   │   │   └── supabase.ts
│   │   └── main.tsx
│   ├── .env.example
│   └── vite.config.ts
├── backend/
│   ├── main.py
│   ├── routers/
│   │   ├── simulate.py
│   │   ├── analyze.py
│   │   └── volunteer.py
│   ├── requirements.txt
│   └── .env.example
├── supabase/
│   ├── auditoriums.sql
│   ├── volunteer_submissions.sql
│   └── seed.sql
└── README.md
```

---

## Environment Variables

**frontend/.env**
```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_BACKEND_URL=http://localhost:8000
```

**backend/.env**
```
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
```

Prompt the user for these values at the phase where they are first needed. Never hardcode credentials.

---

## Pages & Routing

| Route | Page | Description |
|---|---|---|
| `/` | Landing | Hero, value proposition, CTA to /app |
| `/app` | Main app | Three-column layout: auditorium selector, slide viewer, legibility report |
| `/auditoriums` | Directory | Searchable, filterable grid of registered auditoriums |
| `/volunteer` | Volunteer form | Multi-step submission form for onboarding a new auditorium |

---

## Build Phases

Implement one phase at a time. After completing each phase, clearly tell the user what they should see in the browser to verify it is working, and ask them to confirm before proceeding to the next phase.

---

### Phase 0 — Scaffold + Static Shell

**Goal:** Working project structure with all four pages rendered as static shells. Nothing functional yet.

- Initialize the monorepo with the folder structure above
- Set up React + Vite frontend with Tailwind CSS and React Router
- Create the four page shells with correct routing
- Match the visual design from the design file for layout, colors, typography, and spacing
- Use placeholder grey boxes where real content (photos, slide images) will go
- Use placeholder copy where real data will appear
- Set up FastAPI backend with a single health-check route: GET /health returns { "status": "ok" }
- Create .env.example files for both frontend and backend listing all variables (values blank)
- Create README.md at root with instructions to run both frontend and backend locally

**Do not implement:** file upload, database connections, color transformation, or any API calls.

**Verification:** Tell the user how to start both the frontend and backend, and describe exactly what they should see on each of the four pages.

---

### Phase 1 — Supabase Setup + Auditorium Data

**Goal:** Auditoriums page pulls real data from Supabase and renders it.

- Prompt the user for their Supabase project URL and anon key
- Install and configure the Supabase JS client in the frontend
- Create supabase/auditoriums.sql to create the auditoriums table with these columns:
  id, university_name, university_city, university_country, room_name, room_capacity,
  projector_make, projector_model, ambient_light_level (dim/moderate/bright),
  color_transform_matrix (jsonb), calibration_date, room_photos (text array), status, created_at
- Create supabase/seed.sql with 5 realistic fictional auditorium records using real projector brands (Epson, Barco, Christie, NEC); color_transform_matrix set to null
- Tell the user to paste both SQL files into the Supabase SQL editor and run them
- Wire the /auditoriums page to fetch from Supabase and render each auditorium as a card
- Add client-side search filtering by university name or city

**Verification:** User sees 5 auditorium cards on the /auditoriums page and search filters them.

---

### Phase 2 — File Upload + Slide Rendering

**Goal:** Users can upload a PDF on the /app page and see their slides rendered.

- Implement file upload dropzone using react-dropzone (PDF only, 50MB max)
- Show upload progress and friendly error messages for wrong type or oversized files
- Render each PDF page as an image using pdf.js (client-side)
- Display rendered slides as a scrollable vertical filmstrip; clicking a thumbnail shows it enlarged
- For .pptx files: show a message directing users to export as PDF instead
- Left panel: compact searchable auditorium list from Supabase; selecting highlights it
- Right panel: placeholder text until both a file and auditorium are selected

**Verification:** User uploads a PDF, sees thumbnails, clicks one to enlarge it, and can select an auditorium on the left.

---

### Phase 3 — Color Simulation Engine

**Goal:** Slides are visually transformed to simulate the selected auditorium's projected output.

Backend POST /simulate:
- Input: base64 PNG image + 3x3 color matrix
- Apply matrix to image pixels using NumPy
- Return transformed image as base64 PNG
- Use this fallback test matrix when auditorium matrix is null (warm washed-out projector):
  [[0.85, 0.10, 0.05], [0.05, 0.80, 0.10], [0.05, 0.05, 0.75]]

Frontend:
- When both a PDF and auditorium are selected, send each slide to /simulate
- Show "Simulating projection..." spinner during processing
- Show progress indicator while batch-processing all slides
- Add an Original / Projected toggle above the viewer with a smooth crossfade animation

**Verification:** User uploads a PDF, selects an auditorium, and the toggle shows a visibly color-shifted version of their slides.

---

### Phase 4 — Legibility Report

**Goal:** Right panel shows per-slide readability analysis of the simulated output.

Backend POST /analyze:
- Input: base64 PNG of the simulated slide
- Return: score (pass/warn/fail), contrast_ratio, and issues array
- Thresholds: fail below 3:1, warn below 4.5:1, pass otherwise

Backend POST /export-report:
- Generate a PDF summary using reportlab
- Include: AudiCheck header, auditorium name, date, per-slide table with scores and issues

Frontend right panel:
- Summary: "X of Y slides need attention"
- Scrollable list with slide number, thumbnail, and color-coded badge per slide
- Clicking a row navigates the main viewer to that slide
- Export Report button downloads the PDF

**Verification:** Color-coded scores appear in the right panel. Clicking a row navigates to the slide. Export downloads a PDF.

---

### Phase 5 — Volunteer Submission Form

**Goal:** Users can submit calibration photos and room metadata to onboard a new auditorium.

Create supabase/volunteer_submissions.sql with columns:
id, university_name, room_name, city, country, capacity, projector_make, projector_model,
ambient_light_level, screen_width_m, screen_height_m, photo_urls (text array),
status (pending/approved/rejected), submitted_at, notes

Tell the user to run this SQL in Supabase before testing the form.

Three-step form on /volunteer with progress indicator:

Step 1 — Room Details: university, room name, city, country, capacity, projector make/model, light level, screen dimensions

Step 2 — Photo Uploads:
- Required: calibration chart from center of audience
- Required: calibration chart from back row
- Required: wide-angle room photo
- Optional: up to 3 additional photos
- Show preview thumbnails; validate minimum 2MP before accepting
- Clear instructional labels for each upload

Step 3 — Review & Submit:
- Summary of all data and photo thumbnails
- Confirmation checkbox
- Submit button (disabled until checkbox checked)

On submit: upload photos to Supabase Storage bucket "volunteer-submissions", insert record with status "pending", show confirmation screen.

**Verification:** Submission appears in Supabase dashboard and photos appear in Supabase Storage.

---

### Phase 6 — Polish + Deployment Prep

**Goal:** Production-ready codebase ready to deploy.

- Error handling on every async action with friendly visible error states
- Loading spinners or skeleton loaders on every async action
- Mobile responsiveness on /volunteer and /auditoriums (390px); /app shows a "best on desktop" banner on mobile
- Descriptive title tag on each route
- Simple favicon
- frontend/vercel.json with correct SPA routing config
- backend/Dockerfile for Railway deployment
- DEPLOYMENT.md with step-by-step deploy instructions for Vercel and Railway
- Final README update

**Verification:** Give the user a numbered deployment checklist they can follow without technical knowledge.

---

## General Instructions for Claude Code

- Implement one phase at a time; never implement features from a future phase early
- After each phase, tell the user what to look for in the browser and ask them to confirm before continuing
- Never hardcode credentials — always use environment variables
- When SQL needs to be run in Supabase, write it to a file in supabase/ and instruct the user to paste it into the Supabase SQL editor
- If the user reports an error, diagnose from the error message before making any changes
- Keep the visual design consistent with the design file throughout all phases
- Prefer simple, readable code over clever abstractions
