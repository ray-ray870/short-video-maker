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
# 長さの違う短い動画（12秒）：選び直しの確認テスト用
ffmpeg -y -loglevel error $V $A -t 12 -map 0:v -map 1:a -c:v libx264 -pix_fmt yuv420p -c:a aac -ac 2 -movflags +faststart short.mp4
# YouTubeで保存した動画に近い形（分割型MP4のいろいろな作り方）
ffmpeg -y -loglevel error $V $A -t 30 -map 0:v -map 1:a -c:v libx264 -pix_fmt yuv420p -g 60 -c:a aac -ac 2 -movflags frag_keyframe+empty_moov+default_base_moof frag_dash.mp4
ffmpeg -y -loglevel error $V $A -t 30 -map 0:v -map 1:a -c:v libx264 -pix_fmt yuv420p -c:a aac -ac 2 -movflags +frag_keyframe+separate_moof+omit_tfhd_offset -frag_duration 2000000 frag_sep.mp4
ffmpeg -y -loglevel error $V $A -t 30 -map 0:v -map 1:a -c:v libx264 -pix_fmt yuv420p -c:a aac -ac 2 -movflags dash+cmaf frag_cmaf.mp4
# 1時間の分割型MP4（1分の動画を60回つなげる）
ffmpeg -y -loglevel error -f lavfi -i testsrc2=size=640x360:rate=30 $A -t 60 -map 0:v -map 1:a -af apad -c:v libx264 -preset ultrafast -b:v 400k -pix_fmt yuv420p -g 60 -c:a aac -ar 44100 -ac 2 -f mp4 long1.mp4
rm -f longlist.txt; for i in $(seq 1 60); do echo "file 'long1.mp4'" >> longlist.txt; done
ffmpeg -y -loglevel error -f concat -safe 0 -i longlist.txt -c copy -movflags frag_keyframe+empty_moov+default_base_moof long_frag.mp4
rm -f long1.mp4
ffprobe -v error -show_entries format=duration,size -of csv=p=0 long_frag.mp4
# 大きい動画（10分・約500MB）：映像にノイズを足して圧縮しにくくし、1分の動画を10回つなげる
ffmpeg -y -loglevel error -f lavfi -i testsrc2=size=1280x720:rate=30 $A -t 60 -map 0:v -map 1:a -af apad -vf noise=alls=60:allf=t -c:v libx264 -preset ultrafast -b:v 6.5M -minrate 6.5M -maxrate 6.5M -bufsize 3M -pix_fmt yuv420p -c:a aac -ar 48000 -ac 2 -f mov big1.mov
rm -f biglist.txt; for i in 1 2 3 4 5 6 7 8 9 10; do echo "file 'big1.mov'" >> biglist.txt; done
ffmpeg -y -loglevel error -f concat -safe 0 -i biglist.txt -c copy -f mov big.mov
rm -f big1.mov
ls -la
ffprobe -v error -show_entries format=duration,size -of csv=p=0 big.mov
for f in *.mov *.mp4 *.webm; do echo "$f: $(ffprobe -v error -show_entries stream=codec_name -of csv=p=0 "$f" | tr '\n' ' ')"; done

# 5分・縦1080x1920・約5Mbps（iPhoneで撮った動画に近い .mov）
rm -f list5.txt; for i in $(seq 1 35); do echo "file 'part.aiff'" >> list5.txt; done
ffmpeg -y -loglevel error -f concat -safe 0 -i list5.txt -c copy speech5.aiff
ffmpeg -y -loglevel error -f lavfi -i testsrc2=size=1080x1920:rate=30 -i speech5.aiff -t 300 -map 0:v -map 1:a -af apad -c:v libx264 -preset ultrafast -b:v 5M -minrate 5M -maxrate 5M -bufsize 3M -pix_fmt yuv420p -c:a aac -ar 48000 -ac 2 -f mov real5.mov
ls -la real5.mov
