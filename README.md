# Rankdin – Recruiter Dashboard

AI-powered resume ranking system. Recruiters rank candidates in real-time using adjustable weight sliders. Resumes are parsed by Google Gemini AI.

## Stack
- **Frontend**: React + Vite + Tailwind CSS (port 5173)
- **Backend**: Node.js + Express (port 3001)
- **Database**: PostgreSQL + Prisma ORM
- **AI**: Google Gemini 1.5 Flash

---

## Quick Start

### 1. Prerequisites
- Node.js 18+
- PostgreSQL running locally
- Google Gemini API key (free at [aistudio.google.com](https://aistudio.google.com))

### 2. Database Setup
```bash
# Create the database in PostgreSQL
psql -U postgres -c "CREATE DATABASE rankdin;"
```

### 3. Backend Setup
```bash
cd backend

# Copy env file and fill in your values
copy .env.example .env
# Edit .env: set DATABASE_URL and GEMINI_API_KEY

# Generate Prisma client
npx prisma generate

# Run migrations (creates tables)
npx prisma migrate dev --name init

# Seed with 5 mock candidates
npx prisma db seed

# Start backend
npm run dev
# → Running at http://localhost:3001
```

### 4. Frontend Setup
```bash
cd frontend

# Start frontend dev server
npm run dev
# → Running at http://localhost:5173
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Server health check |
| GET | `/candidates` | All candidates + features |
| POST | `/rank-candidates` | Weighted scoring + sorted list |
| POST | `/upload-resume` | Upload PDF → Gemini parse → DB |

### POST /rank-candidates body example:
```json
{
  "skillsWeight": 0.4,
  "projectsWeight": 0.2,
  "internshipsWeight": 0.2,
  "cgpaWeight": 0.1,
  "certificationsWeight": 0.1
}
```

---

## Resume Upload Flow
1. Drop a PDF on the upload panel
2. Backend extracts text with `pdf-parse`
3. Gemini AI extracts: skills, CGPA, experience, projects, certifications
4. Features saved to DB
5. Candidate appears in ranked list instantly

---

## Scoring Formula
```
score = (skills × skillsWeight) + (projects × projectsWeight) +
        (internships × internshipsWeight) + (cgpa_normalized × cgpaWeight) +
        (certifications × certificationsWeight)
```
Scaled to 0–100. CGPA normalized to 0–10 scale.
