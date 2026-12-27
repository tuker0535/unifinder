t(){ s=$(date +%s); node rec.mjs "$@" 2>&1 | tail -2 | cut -c1-200; echo "$1 took $(( $(date +%s)-s )) s"; }
(t campus) & (t compare) & (t ask-clock) & wait
