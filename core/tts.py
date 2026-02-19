import os
from gtts import gTTS

class TTSEngine:
    def generate_audio(self, text: str, output_path: str):
        try:
            tts = gTTS(text=text, lang='en')
            # Ensure directory exists
            os.makedirs(os.path.dirname(output_path), exist_ok=True)
            tts.save(output_path)
        except Exception as e:
            print(f"Error generating TTS: {e}")
