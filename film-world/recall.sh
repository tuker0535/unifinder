cd "$(dirname "$0")"; t(){ s=$(date +%s); node rec.mjs "$@" 2>&1 | tail -3 | cut -c1-300; echo "$1 took $(( $(date +%s)-s )) s"; }
(t glass) & (t afford) & (t ask-home; t ask-like; t phone) & (t campus; t compare; t ask-clock) & wait; du -sh plates; ls plates/* | wc -l
