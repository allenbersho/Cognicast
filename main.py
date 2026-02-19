from fastapi import FastAPI, BackgroundTasks, Request
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from core.orchestrator import Orchestrator
import uvicorn
import os

app = FastAPI()
orchestrator = Orchestrator()

# Ensure static directories exist
os.makedirs("static/videos", exist_ok=True)

app.mount("/static", StaticFiles(directory="static"), name="static")

@app.get("/", response_class=HTMLResponse)
async def read_root():
    if os.path.exists("static/index.html"):
        with open("static/index.html", "r", encoding="utf-8") as f:
            return f.read()
    return "<h1>CogniCast Frontend Placeholder</h1>"

@app.post("/generate")
async def generate_video(topic: str, complexity: str, background_tasks: BackgroundTasks):
    job_id = "demo_job" # simplified
    background_tasks.add_task(orchestrator.generate_video, topic, complexity)
    return {"message": "Video generation started", "job_id": job_id}

@app.get("/status/{job_id}")
async def get_status(job_id: str):
    return {"status": "processing"}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
