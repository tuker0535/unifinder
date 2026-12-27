# bash finish.sh 1 19 23    redraw these 2-second pieces, join picture and sound, make the phone copy, check everything
cd "$(dirname "$0")"
FF="/c/Users/malhe/AppData/Local/CapCut/Apps/9.4.0.4015/ffmpeg.exe"
V="../UniFinder promo 1080p.mp4"
if [ "$#" -gt 0 ]; then
  node capture.mjs parts "$@" > out/parts.log 2>&1 || { tail -5 out/parts.log; exit 1; }
  tail -1 out/parts.log
fi
node mix.mjs mux > out/mix.log 2>&1 || { tail -5 out/mix.log; exit 1; }
tail -2 out/mix.log
"$FF" -v error -y -i "$V" -c:v h264_nvenc -preset p7 -tune hq -rc vbr -cq 21 -b:v 0 -maxrate 9M -bufsize 18M -profile:v high -spatial-aq 1 -bf 3 -b_ref_mode middle -rc-lookahead 32 -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 160k -movflags +faststart "../UniFinder promo phone.mp4" &
node ../film/check.mjs "$V" &
bash strips.sh "$V" &
wait
ls -la ../*promo*.mp4
