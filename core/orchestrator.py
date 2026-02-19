from .research.orchestrator import ResearchOrchestrator
from .scripting import ScriptingEngine
from .media import MediaFetcher
from .tts import TTSEngine
from .rendering import VideoRenderer
import os
import uuid

class Orchestrator:
    def __init__(self):
        self.researcher = ResearchOrchestrator()
        self.scripter = ScriptingEngine()
        self.media = MediaFetcher()
        self.tts = TTSEngine()
        self.renderer = VideoRenderer()

    def generate_video(self, topic: str, complexity: str) -> str:
        # 1. Research
        print(f"Researching {topic}...")
        research_data = self.researcher.research(topic)
        
        # 2. Scripting
        print("Generating script...")
        script = self.scripter.generate_script(topic, research_data, complexity)
        
        # 3. Media & TTS
        print("Fetching media and generating audio...")
        # Check if script has sections
        if not script.sections:
             print("Error: No script sections generated.")
             return ""
        
        all_visual_cues = []
        for s in script.sections:
            if s.visual_cues:
                all_visual_cues.append(s.visual_cues[0])
            else:
                all_visual_cues.append(topic)
                
        images = self.media.fetch_images(all_visual_cues)
        
        audio_files = []
        job_id = str(uuid.uuid4())
        base_dir = f"temp/{job_id}"
        os.makedirs(base_dir, exist_ok=True)
        
        for i, section in enumerate(script.sections):
            audio_path = f"{base_dir}/segment_{i}.mp3"
            self.tts.generate_audio(section.narration, audio_path)
            audio_files.append(audio_path)
            
        # 4. Rendering
        print("Rendering video...")
        output_path = f"static/videos/{job_id}.mp4"
        os.makedirs(os.path.dirname(output_path), exist_ok=True)
        self.renderer.render_video(script, images, audio_files, output_path)
        
        return output_path
