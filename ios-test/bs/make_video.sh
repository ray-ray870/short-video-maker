#!/bin/bash
# 本物のiPhone（BrowserStack）用のテスト動画：2分半・縦1080x1920・話し声入り（iPhoneで撮った動画に近い）
set -e
mkdir -p ios-test/v && cd ios-test/v
python3 - <<'PY'
from gtts import gTTS
gTTS("こんにちは。みっちークリップ工房のテストです。今日はいい天気ですね。これから動画の文字起こしを確認します。", lang="ja").save("part.mp3")
PY
rm -f listbs.txt; for i in $(seq 1 25); do echo "file 'part.mp3'" >> listbs.txt; done
ffmpeg -y -loglevel error -f concat -safe 0 -i listbs.txt -c:a pcm_s16le speechbs.wav
ffmpeg -y -loglevel error -f lavfi -i testsrc2=size=1080x1920:rate=30 -i speechbs.wav -t 150 -map 0:v -map 1:a -af apad -c:v libx264 -preset veryfast -b:v 4M -maxrate 4M -bufsize 4M -pix_fmt yuv420p -c:a aac -ar 48000 -ac 2 -movflags +faststart real150.mp4
ffmpeg -y -loglevel error -f lavfi -i testsrc2=size=720x1280:rate=30 -i speechbs.wav -t 30 -map 0:v -map 1:a -c:v libx264 -preset veryfast -pix_fmt yuv420p -c:a aac -ar 44100 -ac 2 -movflags +faststart plain.mp4
ls -la real150.mp4 plain.mp4
