# strips of every scene change, 8 pictures a second:  bash strips.sh <video>
cd "$(dirname "$0")"
FF="/c/Users/malhe/AppData/Local/CapCut/Apps/9.4.0.4015/ffmpeg.exe"
one() {
  "$FF" -v error -y -ss "$2" -t 2 -i "$VID" -vf "fps=8,scale=480:270,tile=4x4" -frames:v 1 "out/strip_$1.jpg"
}
VID="$1"
one a 2.2 & one b 10.4 & one c 14.6 & one d 18.9 & one e 25.4 &
wait
one f 31.3 & one g 33.7 & one h 35.7 & one i 37.6 & one j 39.4 &
wait
one k 43.7 & one l 47.4 & one m 52.2 & one n 53.6 & one o 57 & one p 58.8 &
wait
ls out/strip_*.jpg | wc -l
