#!/bin/bash
# Linux（Android版Chromeテスト用）のテスト動画。日本語の読み上げは gTTS で作る
set -e
mkdir -p ios-test/v && cd ios-test/v
python3 - <<'PY'
from gtts import gTTS
gTTS("こんにちは。みっちークリップ工房のテストです。今日はいい天気ですね。これから動画の文字起こしを確認します。", lang="ja").save("part.mp3")
PY
rm -f list.txt; for i in 1 2 3 4 5 6 7 8; do echo "file 'part.mp3'" >> list.txt; done
ffmpeg -y -loglevel error -f concat -safe 0 -i list.txt -c:a pcm_s16le speech.wav
V="-f lavfi -i testsrc2=size=720x1280:rate=30"; A="-i speech.wav"
ffmpeg -y -loglevel error $V $A -t 30 -map 0:v -map 1:a -c:v libx264 -preset veryfast -pix_fmt yuv420p -c:a aac -ar 44100 -ac 2 -movflags +faststart plain.mp4
ffmpeg -y -loglevel error $V $A -t 30 -map 0:v -map 1:a -c:v libx264 -preset veryfast -pix_fmt yuv420p -c:a aac -ar 48000 -ac 2 -f mov iphone_h264.mov
ffmpeg -y -loglevel error $V $A -t 30 -map 0:v -map 1:a -c:v libx264 -preset veryfast -pix_fmt yuv420p -g 60 -c:a aac -ac 2 -movflags frag_keyframe+empty_moov+default_base_moof frag_dash.mp4
ffmpeg -y -loglevel error $V $A -t 30 -map 0:v -map 1:a -c:v libvpx -b:v 800k -deadline realtime -c:a libopus web.webm
# 300MBを超える画面録画風（音は1チャンネル44.1kHz、moovは後ろ）：1分を6回つなぐ
ffmpeg -y -loglevel error -f lavfi -i testsrc2=size=1080x2340:rate=30 $A -t 60 -map 0:v -map 1:a -af apad -vf noise=alls=50:allf=t -c:v libx264 -preset ultrafast -b:v 8M -minrate 8M -maxrate 8M -bufsize 3M -pix_fmt yuv420p -c:a aac -ar 44100 -ac 1 big1.mp4
rm -f biglist.txt; for i in 1 2 3 4 5 6; do echo "file 'big1.mp4'" >> biglist.txt; done
ffmpeg -y -loglevel error -f concat -safe 0 -i biglist.txt -c copy screen_big.mp4
rm -f big1.mp4
ls -la

# 5分・縦1080x1920・約5Mbps（スマホで撮った動画に近い。300MB以下）
rm -f list5.txt; for i in $(seq 1 40); do echo "file 'part.mp3'" >> list5.txt; done
ffmpeg -y -loglevel error -f concat -safe 0 -i list5.txt -c:a pcm_s16le speech5.wav
ffmpeg -y -loglevel error -f lavfi -i testsrc2=size=1080x1920:rate=30 -i speech5.wav -t 300 -map 0:v -map 1:a -af apad -c:v libx264 -preset ultrafast -b:v 5M -minrate 5M -maxrate 5M -bufsize 3M -pix_fmt yuv420p -c:a aac -ar 44100 -ac 2 -movflags +faststart real5.mp4
ls -la real5.mp4

# 17分・1080x608・約3.7Mbps・音は1チャンネル44.1kHz・moovは後ろ（Androidの画面録画に近い、約470MB）
rm -f list17.txt; for i in $(seq 1 120); do echo "file 'part.mp3'" >> list17.txt; done
ffmpeg -y -loglevel error -f concat -safe 0 -i list17.txt -c:a pcm_s16le speech17.wav
ffmpeg -y -loglevel error -f lavfi -i testsrc2=size=1080x608:rate=30 -i speech17.wav -t 1020 -map 0:v -map 1:a -af apad -c:v libx264 -preset ultrafast -b:v 3.7M -minrate 3.7M -maxrate 3.7M -bufsize 2M -pix_fmt yuv420p -c:a aac -ar 44100 -ac 1 screen17.mp4
ls -la screen17.mp4
