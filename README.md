# Predictive Maintenance System

Full-stack ML web application for industrial fault prediction using two independent models:

- Dataset 1: Environmental Sensor Analysis (SVM)
- Dataset 2: Mechanical Performance Analysis (Random Forest)

## Tech Stack

- Frontend: Next.js 16, TypeScript, Tailwind CSS 4, Axios, Zod, Zustand
- Backend: Flask 3, scikit-learn, joblib, marshmallow, Flask-CORS, Gunicorn
- CI: GitHub Actions (lint, test, build, backend tests)

## Project Structure

```text
backend/
  app/
    models/
    routes/
    utils/
  ml_models/
  tests/
src/
  app/
  components/
  context/
  lib/
  types/
```

## Model Artifacts

Integrated artifacts in `backend/ml_models`:

- `model_dataset1_svm.pkl`
- `model_dataset2_rf.pkl`
- `scaler_dataset1.pkl`
- `scaler_dataset2.pkl`

## Local Run

Use two terminals.

### Terminal 1: Backend

```powershell
cd "C:\Users\anasm\Desktop\ML Intrenship\predictivemaintenancesystem\backend"
python -m pip install -r requirements.txt
Copy-Item .env.example .env -Force
python app.py
```

Backend URL: `http://127.0.0.1:8000`

### Terminal 2: Frontend

```powershell
cd "C:\Users\anasm\Desktop\ML Intrenship\predictivemaintenancesystem"
npm install
Copy-Item .env.example .env.local -Force
npm run dev
```

Frontend URL: `http://localhost:3000`

## API

Base URL: `http://127.0.0.1:8000/api/v1`

- `POST /predict/dataset1`
- `POST /predict/dataset2`
- `GET /health`
- `GET /models/info`

## Tests

Frontend:

```bash
npm run test
```

Backend:

```bash
python -m pytest backend -q
```

## Deployment

### Backend (Render)

- Build: `pip install -r requirements.txt`
- Start: `gunicorn -c gunicorn_config.py wsgi:app`

### Frontend (Vercel)

- Build: `npm run build`
- Required env: `NEXT_PUBLIC_API_URL`

## Notes

- Strict input validation on frontend and backend.
- CORS configured for local frontend origins.
- Prediction history stored client-side with Zustand.
