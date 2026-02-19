from pydantic import BaseModel
from typing import List, Optional

class VideoSection(BaseModel):
    narration: str
    visual_cues: List[str]
    duration: float

class VideoScript(BaseModel):
    title: str
    sections: List[VideoSection]
