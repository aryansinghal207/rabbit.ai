# Sales Insight Automator

This repo contains a prototype of the Sales Insight Automator described in the case study. It provides a web UI for uploading CSV/XLSX sales data and sends an AI-generated summary via email.

## Live URLs
- Frontend: (to be deployed)
- Backend Swagger: (to be deployed `/docs`)

## Architecture
- **Frontend:** React/Vite SPA in `frontend/`.
- **Backend:** FastAPI app in `backend/app` with `/process` endpoint. Swagger UI accessible at `/docs`.
- **AI Engine:** Placeholder function `generate_summary` that should call an LLM API using `LLM_API_KEY` environment variable.
- **Email Delivery:** `send_email` stub; integrate real provider using `EMAIL_API_KEY` or SMTP credentials.

## Running Locally via Docker
1. Copy `.env.example` to `.env` and fill in keys.
2. Build and start:
   ```bash
   docker-compose up --build
   ```
3. Frontend available at http://localhost:3000
4. Backend Swagger at http://localhost:8000/docs

## Security Notes
- Endpoints validate file types and email using Pydantic.
- CORS is restricted to allow all origins during development; tighten in production.
- Rate limiting or authentication not implemented; consider adding API keys or OAuth.
- Email/API keys are stored in environment, not in source.

## CI/CD
A GitHub Action runs on pull requests to `main`:
- Installs dependencies for backend and frontend
- Lints Python code with flake8
- Builds frontend using npm

## Deployment
- Frontend can be deployed to Vercel/Netlify using the `frontend` directory.
- Backend can be deployed to Render, Heroku, or similar using the `backend` branch.

## .env.example
See `.env.example` for required environment variables.

## Future Improvements
- Integrate real LLM (Gemini/Groq).
- Implement actual email sending (SendGrid/SMTP).
- Add authentication and rate limiting.
- Additional error handling and logging.
