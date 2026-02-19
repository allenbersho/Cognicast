# CogniCast

CogniCast is an automated educational video generation engine. It takes a user query (e.g., "Black Holes") and a complexity level, researches the topic, generates a script using an LLM (Ollama or OpenAI), fetches relevant media, synthesizes voiceovers, and renders a complete educational video.

## 🏗️ Project Architecture

```
cognicast/
├── main.py                     # 🟢 Entry Point. FastAPI server that exposes the API and serves the frontend.
│                               #    - POST /generate: Starts a background video generation job.
│                               #    - GET /status/{job_id}: Checks the status of a job.
│                               #    - GET /: Serves the frontend interface.
│
├── core/                       # 🧠 Core Logic Module
│   ├── orchestrator.py         #    - The "Brain". Coordinates all phases: Research -> Scripting -> Media/TTS -> Rendering.
│   │                           #    - Connects all other modules together.
│   │
│   ├── scripting.py            #    - LLM Interface. Generates the video script (JSON) from research data.
│   │                           #    - Supports local Ollama (via LangChain) and OpenAI.
│   │
│   ├── media.py                #    - Visuals Manager. Fetches images for each script section.
│   │                           #    - Strategies: Unsplash API (if key provided) -> Generated Charts -> Placeholders.
│   │
│   ├── tts.py                  #    - Voice Synthesis. Converts script narration to audio files.
│   │                           #    - Uses `gTTS` (Google Text-to-Speech) for free, high-quality audio.
│   │
│   ├── rendering.py            #    - Video Editor. Combines images, audio, and text overlays into a .mp4 file.
│   │                           #    - Uses `MoviePy` for video composition and Ken Burns effects.
│   │
│   ├── models.py               #    - Data Structures. Pydantic models defining `VideoScript` and `VideoSection`.
│   │                           #    - Ensures strictly typed data passing between modules.
│   │
│   └── research/               # 🔎 Research Sub-module
│       ├── orchestrator.py     #    - Aggregates data from multiple scrapers.
│       ├── base_scraper.py     #    - Abstract base class for scrapers.
│       ├── wikipedia_scraper.py#    - Fetches summaries from Wikipedia.
│       ├── arxiv_scraper.py    #    - Fetches scientific paper abstracts from ArXiv.
│       └── duckduckgo_scraper.py#   - Fetches search results and instant answers from DuckDuckGo.
│
├── static/                     # 🎨 Frontend Assets
│   └── index.html              #    - A simple web dashboard to interact with the API.
│
├── tests/                      # 🧪 Tests
│   └── test_research.py        #    - Unit test for the research module.
│
└── .env.example                # ⚙️ Configuration Template
                                #    - Defines environment variables for API keys and LLM settings.
```

## 🚀 How It Works

1.  **Request**: User sends a topic to the API (or via the Frontend).
2.  **Research**: `ResearchOrchestrator` queries Wikipedia, ArXiv, and DuckDuckGo to gather facts.
3.  **Scripting**: `ScriptingEngine` sends the research + complexity level to the LLM (Ollama). The LLM returns a strictly formatted JSON script with narration, visual cues, and durations.
4.  **Asset Generation**:
    *   `MediaFetcher` finds images matching the "visual cues".
    *   `TTSEngine` generates MP3 audio for the "narration".
5.  **Rendering**: `VideoRenderer` aligns the images, audio, and subtitles to create a final video file.
6.  **Result**: The video path is returned to the user.

## 🛠️ Setup & Usage

### Prerequisites
*   Python 3.10+
*   [FFmpeg](https://ffmpeg.org/download.html) (Installed and added to system PATH)
*   [Ollama](https://ollama.com/) (Running locally with `llama3.1:8b`)

### Installation

1.  **Clone the repository**
2.  **Create a Virtual Environment**:
    ```bash
    python -m venv venv
    .\venv\Scripts\Activate  # Windows
    # source venv/bin/activate # Linux/Mac
    ```
3.  **Install Dependencies**:
    ```bash
    pip install -r requirements.txt
    ```
4.  **Configure Environment**:
    ```bash
    copy .env.example .env
    # Edit .env if you have an OpenAI or Unsplash key.
    # defaults work out-of-the-box with Ollama.
    ```

### Running the App

1.  **Start Ollama** (if using local LLM):
    ```bash
    ollama run llama3.1:8b
    ```
2.  **Start the Server**:
    ```bash
    python main.py
    ```
3.  **Open the Frontend**:
    Visit `http://localhost:8000` in your browser.
