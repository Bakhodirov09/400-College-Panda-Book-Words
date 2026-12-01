"""Generate static Google Translate TTS audio for Weeks 1–5.

Run once before deploying the static site:
    python3 -m pip install -r requirements-tts.txt
    python3 generate_tts.py

The generated MP3 files are served as ordinary site assets. Students' browsers
do not call this script or a project backend.
"""

import json
import time
from pathlib import Path

from gtts import gTTS


ROOT = Path(__file__).resolve().parent
OUTPUT_DIR = ROOT / "audio" / "tts"
MAX_WORDS = 5 * 25


def main():
    with (ROOT / "vocab.json").open(encoding="utf-8") as source:
        data = json.load(source)

    all_words = [
        word
        for key in sorted(data, key=lambda value: int(value))
        for word in (data[key] if isinstance(data[key], list) else [])
        if isinstance(word, dict) and word.get("word")
    ]
    words = all_words[:MAX_WORDS]
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    for index, item in enumerate(words, start=1):
        destination = OUTPUT_DIR / f"{index}.mp3"
        if destination.exists() and destination.stat().st_size:
            print(f"[{index}/{len(words)}] exists: {item['word']}")
            continue

        print(f"[{index}/{len(words)}] generating: {item['word']}")
        gTTS(text=item["word"], lang="en").save(str(destination))
        time.sleep(0.15)

    print(f"Done. Audio files are in {OUTPUT_DIR.relative_to(ROOT)}.")


if __name__ == "__main__":
    main()
