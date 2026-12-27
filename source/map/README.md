# The map page

- `friend/`: an untouched copy of a friend's map. Never edit it.
- `more.mjs`: makes `more.json` and `data/`: the universities the map did not have, and prices that agree with the other pages.
- `build.mjs`: `mapPage()` makes `map.html` and `assets/map/` from `friend/` with patches. Each old text must occur exactly once, or the build stops.
- `bridge.js`: runs before the map (`window.UFB`): saved list, home country, links from the other pages.
- `wish-worker.js`: works out what was asked for with the site's own code, in the background.
- `extra.css`: the header, the font and the few changes of looks.
- Cardi, the friend's assistant: its code is `friend/app3.js`, the online look-up `friend/client/cardi-wiki.js` (Wikipedia and Wikidata, from the browser, no key) and the small trained model `friend/client/cardi-model.js`. It reads the same universities and prices as the map, so also the ones from `more.json`. What is changed in it is at `put('app3.js'` in `build.mjs`, and `cardi` in `bridge.js`: it gives a link to the other pages instead of leaving the map in the middle of an answer. The button is `ASKB` in `build.mjs`.
- `ours.js`: the owner's own map (dots and glass) in place of the friend's map drawing; the rest of the page stays the friend's.

The data files can arrive in any order. After a change here run `node tests/race.cjs [address] [rounds]` from `source/`: it opens search links with the files held back at random, and the list must always end the same.

Run `node build-site.mjs` from `source/`; it builds this page too. The home page is made by `home.mjs` and `site/index.html`.
