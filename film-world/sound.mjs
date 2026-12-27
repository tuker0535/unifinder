// Music from ElevenLabs: node sound.mjs a b      (the key is read from the environment and never printed; effects come from ../film/audio)
import fs from 'node:fs';
const KEY = process.env.ELEVENLABS_API_KEY, OUT = new URL('./audio/', import.meta.url);
const sec = (section_name, s, pos, neg = []) => ({ section_name, positive_local_styles: pos, negative_local_styles: neg, duration_ms: s * 1000, lines: [] });
const PLAN = {
  positive_global_styles: ['instrumental', 'exactly 120 BPM', '4/4', 'premium technology product launch film', 'modern electronic with real warmth', 'deep round sub bass', 'crisp tight percussion', 'felt piano and soft analog synths', 'very clean spacious studio production', 'elegant, confident, uplifting'],
  negative_global_styles: ['vocals', 'vocal chops', 'singing', 'spoken word', 'corporate ukulele', 'cheesy', 'epic orchestral trailer', 'distortion', 'lo-fi', 'trap hi-hats', 'EDM festival lead'],
  sections: [
    sec('Opening', 12, ['near silence', 'single felt piano notes with long tails', 'deep soft pulse like a heartbeat', 'slowly rising air and shimmer', 'wonder'], ['drums', 'full beat']),
    sec('Reveal', 10, ['the beat arrives on the first beat', 'warm punchy kick and claps', 'simple memorable piano hook', 'deep bass'], []),
    sec('Groove', 14, ['same groove goes on', 'plucked synth counter melody', 'precise ticking percussion', 'driving'], []),
    sec('Breath', 6, ['drums drop out', 'floating pads and piano', 'spacious'], ['kick drum']),
    sec('Lift', 14, ['full groove returns bigger', 'uplifting chords', 'layered percussion'], []),
    sec('Ending', 6, ['one final clean hit on the first beat', 'warm piano chord ringing out into silence'], ['drums continuing']),
  ],
};
await Promise.all(process.argv.slice(2).map(async n => { const r = await fetch('https://api.elevenlabs.io/v1/music?output_format=mp3_44100_192', { method: 'POST', headers: { 'xi-api-key': KEY, 'content-type': 'application/json' }, body: JSON.stringify({ composition_plan: PLAN, model_id: 'music_v1', respect_sections_durations: true }) }); if (!r.ok) return console.log(n, 'FAILED', r.status, (await r.text()).slice(0, 400)); const f = new URL(`music-${n}.mp3`, OUT); fs.writeFileSync(f, Buffer.from(await r.arrayBuffer())); console.log('saved', n, fs.statSync(f).size); }));
