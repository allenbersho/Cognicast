from moviepy import *
from .models import VideoScript
import os

class VideoRenderer:
    def render_video(self, script: VideoScript, images: list, audio_files: list, output_path: str):
        clips = []
        try:
            from moviepy import ImageClip, AudioFileClip, concatenate_videoclips
            
            for i, section in enumerate(script.sections):
                if i < len(images) and i < len(audio_files):
                    image_path = images[i]
                    audio_path = audio_files[i]
                    
                    try:
                        audio = AudioFileClip(audio_path)
                        # Compatible with MoviePy v2.0+ (with_duration) and v1.x (set_duration alias often exists or we use with_duration which is v2 style)
                        # Actually v1.x uses set_duration, v2 uses with_duration.
                        # Since we are installing fresh, it's likely v2.0.0 or closely related.
                        # Let's try v2 syntax.
                        clip = ImageClip(image_path)
                        clip = clip.with_duration(audio.duration)
                        clip = clip.with_audio(audio)
                        clip = clip.with_fps(24)
                        clips.append(clip)
                    except AttributeError:
                         # Fallback for v1.x if 'with_duration' fails
                        audio = AudioFileClip(audio_path)
                        clip = ImageClip(image_path)
                        clip = clip.set_duration(audio.duration)
                        clip = clip.set_audio(audio)
                        clip = clip.set_fps(24)
                        clips.append(clip)
                    except Exception as e:
                        print(f"Error creating clip for section {i}: {e}")

            if clips:
                final_video = concatenate_videoclips(clips)
                final_video.write_videofile(output_path, codec="libx264", audio_codec="aac")
                
        except Exception as e:
             print(f"Error in render_video: {e}")
