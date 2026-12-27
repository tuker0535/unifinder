# several contact sheets at the same time:  bash sheets.sh "s0 32.3 33.4" "s5 38.5 39"
cd "$(dirname "$0")"
for a in "$@"; do
  set -- $a
  n=$1
  shift
  (SHEET=$n timeout 75 node capture.mjs stills "$@" 2>&1 | tail -1) &
done
wait
