# Generate word audio

The site uses static MP3 files for the Google gTTS voice, so students' browsers do not need an app backend or a live Google TTS request. The files are needed for the first 125 words (Weeks 1–5).

Run these commands from this folder on a computer with internet access:

```sh
python3 -m pip install -r requirements-tts.txt
python3 generate_tts.py
```

The script writes files to `audio/tts/1.mp3` through `audio/tts/125.mp3`. Include the generated `audio/tts` folder when deploying the site. If an audio file is missing, the page falls back to an available English voice in the browser.
