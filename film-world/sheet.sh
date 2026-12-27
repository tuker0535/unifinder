# bash sheet.sh out.jpg columns width picture...   -> one contact sheet
FF="/c/Users/malhe/AppData/Local/CapCut/Apps/9.4.0.4015/ffmpeg.exe"; out=$1; cols=$2; w=$3; shift 3; h=$((w*9/16)); a=(); f=""; s=""; l=""; i=0
for x in "$@"; do a+=(-i "$x"); f="$f[$i:v]scale=$w:$h:force_original_aspect_ratio=decrease,pad=$w:$h:-1:-1:gray,setsar=1[s$i];"; s="$s[s$i]"; l="$l$( [ $i -gt 0 ] && echo '|')$((i%cols*w))_$((i/cols*h))"; i=$((i+1)); done
"$FF" -v error -y "${a[@]}" -filter_complex "$f${s}xstack=inputs=$i:layout=$l:fill=gray" -q:v 4 "$out"
