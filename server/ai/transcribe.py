# import whisper

# print("Loading model...")

# model = whisper.load_model("small")

# print("Model loaded!")

# result = model.transcribe(
#     "ai/khutbah6.mpeg",
#     language="ar"
# )

# print(result["language"])
# print("\nTranscript:\n")
# print(result["text"])
import sys

sys.stdout.reconfigure(encoding="utf-8")

import whisper
import requests
import sys

audio_url = sys.argv[1]

audio_file = "temp.mp3"

response = requests.get(audio_url)

with open(audio_file, "wb") as f:
    f.write(response.content)

model = whisper.load_model("small")

result = model.transcribe(
    audio_file,
    language="ar"
)

print(result["text"].strip())