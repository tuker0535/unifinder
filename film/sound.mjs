// Music and effects from ElevenLabs. node sound.mjs music a | node sound.mjs sfx [name ...]
// The key is read from the environment and never printed.
import fs from 'node:fs';
const KEY = process.env.ELEVENLABS_API_KEY, OUT = new URL('./audio/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const H = { 'xi-api-key': KEY, 'content-type': 'application/json' };
const save = async (r, f) => { if (!r.ok) { console.log(f, 'FAILED', r.status, (await r.text()).slice(0, 500)); return; } fs.writeFileSync(new URL(f, OUT), Buffer.from(await r.arrayBuffer())); console.log('saved', f, fs.statSync(new URL(f, OUT)).size); };
const [kind, ...args] = process.argv.slice(2);
const sec = (section_name, s, pos, neg = []) => ({ section_name, positive_local_styles: pos, negative_local_styles: neg, duration_ms: s * 1000, lines: [] });
const PLAN = {
  positive_global_styles: ['instrumental', 'exactly 120 BPM', '4/4', 'modern minimal electronic pop', 'technology product launch film', 'crisp finger snaps', 'warm plucked synth and marimba hook', 'round punchy kick', 'clean spacious studio production', 'confident, bright and playful'],
  negative_global_styles: ['vocals', 'vocal chops', 'singing', 'spoken word', 'corporate ukulele', 'epic orchestral', 'distortion', 'dark', 'lo-fi', 'trap hi-hats'],
  sections: [
    sec('Opening', 8, ['very sparse', 'single soft marimba notes with lots of silence', 'light finger snaps', 'no drums', 'curious'], ['kick drum', 'full beat']),
    sec('Build', 4, ['rising anticipation', 'plucks getting faster', 'gentle riser', 'short silence on the last half beat'], ['big crash']),
    sec('Drop', 12, ['full groove enters on the first beat', 'punchy kick, snaps and claps', 'catchy plucked hook', 'bouncy bass'], []),
    sec('Groove', 13, ['same groove keeps going', 'extra percussion', 'bright counter melody', 'driving and energetic'], []),
    sec('Breakdown', 6, ['stripped back to bass, snaps and soft plucks', 'deep and spacious'], ['crash cymbals']),
    sec('Lift', 6, ['full groove returns', 'uplifting chords', 'building to the end'], []),
    sec('Ending', 5, ['one final clean hit on the first beat', 'warm chord ringing out to silence'], ['drums continuing', 'new melody']),
  ],
};
if (kind == 'music') for (const n of args) await save(await fetch('https://api.elevenlabs.io/v1/music?output_format=mp3_44100_128', { method: 'POST', headers: H, body: JSON.stringify({ composition_plan: PLAN, model_id: 'music_v1', respect_sections_durations: true }) }), `music-${n}.mp3`);
const FX = {
  pop: ['One tiny soft bubble pop, warm and round, very short, close up, dry studio recording, no music', 0.5],
  air: ['Very soft airy whoosh passing by from left to right, smooth, gentle breath of air, no impact, no music', 1.2],
  glide: ['A smooth glass object sliding softly across a wooden desk and stopping with a tiny tap, close up, dry, no music', 1.2],
  key: ['One single key press on a quiet modern laptop keyboard, soft, close up, dry, no music', 0.5],
  enter: ['One firm press of the return key on a quiet modern laptop keyboard, close up, dry, no music', 0.5],
  click: ['One soft computer mouse click, close up, dry studio recording, no music', 0.5],
  swarm: ['Thousands of tiny glass beads rolling and gathering together quickly into a bowl, rising in density, then stopping, dry, no music', 2.0],
  thump: ['One deep soft felt thump, like a padded kick drum hit once, warm low end, short, clean, no music', 0.8],
};
if (kind == 'sfx') for (const n of args.length ? args : Object.keys(FX)) await save(await fetch('https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_128', { method: 'POST', headers: H, body: JSON.stringify({ text: FX[n][0], duration_seconds: FX[n][1], prompt_influence: 0.6 }) }), `fx-${n}.mp3`);
const s = await (await fetch('https://api.elevenlabs.io/v1/user/subscription', { headers: H })).json(); console.log('credits used', s.character_count, 'of', s.character_limit);
