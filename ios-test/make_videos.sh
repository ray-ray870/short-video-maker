#!/bin/bash
# テスト動画を作る（日本語の読み上げ音声入り・約30秒）。macOSの say を使用。
set -e
mkdir -p ios-test/v
cd ios-test/v
TEXT="こんにちは。みっちークリップ工房のテストです。今日はいい天気ですね。これから動画の文字起こしを確認します。"
VOICE=""
say -v '?' | grep -q '^Kyoko' && VOICE="-v Kyoko"
rm -f speech.aiff part.aiff list.txt
say $VOICE -o part.aiff "$TEXT"
for i in 1 2 3 4 5 6; do echo "file 'part.aiff'" >> list.txt; done
ffmpeg -y -loglevel error -f concat -safe 0 -i list.txt -c copy speech.aiff
V="-f lavfi -i testsrc2=size=720x1280:rate=30"
A="-i speech.aiff"
ffmpeg -y -loglevel error $V $A -t 30 -map 0:v -map 1:a -c:v libx264 -pix_fmt yuv420p -c:a aac -ar 48000 -ac 2 -f mov iphone_h264.mov
ffmpeg -y -loglevel error $V $A -t 30 -map 0:v -map 1:a -c:v libx265 -tag:v hvc1 -pix_fmt yuv420p -c:a aac -ar 48000 -ac 2 -f mov iphone_hevc.mov
ffmpeg -y -loglevel error $V $A -t 30 -map 0:v -map 1:a -c:v libx264 -pix_fmt yuv420p -c:a aac -ar 44100 -ac 2 -movflags +faststart plain.mp4
ffmpeg -y -loglevel error $V $A -t 30 -map 0:v -map 1:a -c:v libx264 -pix_fmt yuv420p -c:a aac -ac 2 -movflags frag_keyframe+empty_moov frag.mp4
ffmpeg -y -loglevel error $V $A -t 30 -map 0:v -map 1:a -c:v libvpx -b:v 800k -deadline realtime -c:a libopus web.webm
ls -la
for f in *.mov *.mp4 *.webm; do echo "$f: $(ffprobe -v error -show_entries stream=codec_name -of csv=p=0 "$f" | tr '\n' ' ')"; done
