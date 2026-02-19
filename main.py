from fastapi import FastAPI, BackgroundTasks, Request
from fastapi.responses import HTMLResponse, FileResponse
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from core.orchestrator import Orchestrator
import uvicorn
import os
import uuid

app = FastAPI(title="CogniCast API")

# CORS – allow Vite dev server and production
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:8000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

orchestrator = Orchestrator()

# In-memory job store (replace with DB for production)
_jobs: dict = {}

# Ensure static directories exist
os.makedirs("static/videos", exist_ok=True)
os.makedirs("static/assets", exist_ok=True)

# Serve the Vite-built JS/CSS bundles at /assets (vite outputs to static/assets/)
app.mount("/assets", StaticFiles(directory="static/assets"), name="assets")
# Serve generated videos at /static/videos
app.mount("/static", StaticFiles(directory="static"), name="static")

@app.get("/", response_class=HTMLResponse)
async def read_root():
    if os.path.exists("static/index.html"):
        with open("static/index.html", "r", encoding="utf-8") as f:
            return f.read()
    return "<h1>CogniCast — build the React app first (npm run build in frontend/)</h1>"

@app.post("/generate")
async def generate_video(topic: str, complexity: str, background_tasks: BackgroundTasks):
    job_id = str(uuid.uuid4())
    _jobs[job_id] = {"status": "processing", "output_path": None, "error": None}

    def run_job(jid: str, t: str, c: str):
        try:
            path = orchestrator.generate_video(t, c)
            _jobs[jid]["status"] = "complete"
            _jobs[jid]["output_path"] = path.replace("\\", "/")
        except Exception as e:
            _jobs[jid]["status"] = "failed"
            _jobs[jid]["error"] = str(e)

    background_tasks.add_task(run_job, job_id, topic, complexity)
    return {"message": "Video generation started", "job_id": job_id}

@app.get("/status/{job_id}")
async def get_status(job_id: str):
    job = _jobs.get(job_id)
    if not job:
        return {"status": "not_found", "job_id": job_id}
    return {"job_id": job_id, **job}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
