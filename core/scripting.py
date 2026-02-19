import json
from .models import VideoScript
# from langchain_community.llms import Ollama
from langchain_ollama import OllamaLLM

class ScriptingEngine:
    def __init__(self, model_name="llama3.1:8b"):
        # self.llm = Ollama(model=model_name)
        self.llm = OllamaLLM(model=model_name)


    def generate_script(self, topic: str, research_data: list, complexity: str) -> VideoScript:
        prompt = f"""
        Create an educational video script about {topic}.
        Complexity Level: {complexity}
        Research Data: {json.dumps(research_data)}

        The output must be a valid JSON object matching the following schema:
        {{
            "title": "Video Title",
            "sections": [
                {{
                    "narration": "Script narration text...",
                    "visual_cues": ["visual cue 1", "visual cue 2"],
                    "duration": 10.5
                }}
            ]
        }}
        """
        try:
            response = self.llm.invoke(prompt)
            # extract json from response if wrapped in markdown code blocks
            json_str = response
            if "```json" in response:
                json_str = response.split("```json")[1].split("```")[0]
            elif "```" in response:
                json_str = response.split("```")[1].split("```")[0]
            
            data = json.loads(json_str)
            return VideoScript(**data)
        except Exception as e:
            print(f"Error scripting video: {e}")
            return VideoScript(title="Error", sections=[])
