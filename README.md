# AudiCheck

Upload your presentation and preview it through the exact projector, lamp, and ambient conditions of your target auditorium — before you step on stage.

## Running locally

### Frontend

```bash
cd frontend
cp .env.example .env          # fill in values when prompted by Phase 1
npm install
npm run dev                   # http://localhost:5173
```

### Backend

```bash
cd backend
cp .env.example .env          # fill in values when prompted by Phase 1
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload     # http://localhost:8000
```

Health check: `curl http://localhost:8000/health` → `{"status":"ok"}`

## Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite + Tailwind CSS v4 + React Router |
| UI components | shadcn/ui (added in Phase 1) |
| File upload | react-dropzone (Phase 2) |
| PDF rendering | pdf.js (Phase 2) |
| Backend | Python + FastAPI |
| Image processing | Pillow + NumPy + OpenCV (Phase 3) |
| Database & Storage | Supabase (Phase 1) |

## Routes

| Path | Page |
|---|---|
| `/` | Landing — hero, value prop, CTA |
| `/app` | Main app — auditorium selector, slide viewer, legibility report |
| `/auditoriums` | Directory — searchable grid of registered rooms |
| `/volunteer` | Multi-step form to onboard a new auditorium |

## Build phases

See `AudiCheck_ClaudeCode_Instructions.md` for the full phase-by-phase plan.
