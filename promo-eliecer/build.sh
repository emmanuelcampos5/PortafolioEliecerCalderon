#!/bin/sh
# Reconstruye el video completo. Necesita la biblioteca lemo-opuscar (LIB), Node, ffmpeg e internet para la voz.
set -e
LIB=${LIB:-C:/Users/emman/lemo-opuscar}; export LIB; export PYTHONUTF8=1
HERE=$(cd "$(dirname "$0")" && (pwd -W 2>/dev/null || pwd)); PY=$LIB/.venv/Scripts/python.exe; [ -x "$PY" ] || PY=$LIB/.venv/bin/python
sh "$HERE/tools/fonts.sh"; cd "$LIB"
"$PY" core/tts/tts_zh.py "$HERE/lines.json" "$HERE/voice" --voice es-CR-JuanNeural --rate +6%
"$PY" "$HERE/tools/words.py"
node core/render/events.mjs "$HERE"
"$PY" "$HERE/mix.py"
node core/render/video.mjs "$HERE" --size 1080x1920 --fps 24 --workers 4 --out "$HERE/out/video.mp4"
LEMO_COLOR=bt709 sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/promo-eliecer.mp4" 24 0
"$PY" core/render/srt.py "$HERE/cues.json" "$HERE/subtitles_es.srt"
node core/render/still.mjs "$HERE" 31.9 --size 1080x1920 --out "$HERE/out" --prefix poster_
cp "$HERE/out/poster_31.9.jpg" "$HERE/poster.jpg"
