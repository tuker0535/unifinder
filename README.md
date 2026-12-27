# UniFinder

Find a university anywhere in the world: 38,703 universities and campuses in 216 countries, on a map, in lists, and side by side. Not sure where to start? Answer six short questions, or ask Cardi, our assistant.

Live site: https://unifinder-web.pages.dev

## How we use AI

**Cardi** is our assistant, on the [map page](https://unifinder-web.pages.dev/map.html). Ask it in English or Spanish, for example "cheapest universities in Germany for engineering". It runs inside your browser, with no API key and no paid AI service.

1. **It understands the question.** Rules we wrote find the university, city, country, subject and topic. Cardi remembers what you were talking about, so "the first one" works as a follow-up.
2. **It answers from our own data.** That is the same data as the map, and Cardi says when a number is an estimate.
3. **It looks things up.** For what our data does not have, like famous alumni, it asks Wikipedia and Wikidata and names the source.
4. **It works out what you meant, or says it does not know.** When nothing above has an answer, a small machine learning model we trained reads the question. Ask "can i get a job on the side in Ireland" and it suggests "Can I work while I study in Ireland?".

| The model | |
|---|---|
| Type | Text classifier (softmax regression) |
| Reads | Words, word pairs and groups of 3 to 5 letters, hashed into 4,096 features, so it can cope with typos |
| Decides | One of 22 topics, such as cost, visas, jobs or scholarships, or "other" |
| Trained on | 344 questions written by hand, each also with typos and with other places, plus 354 questions from our own tests, labelled by the rules |
| Speaks up | Only when it is at least 85% sure. Otherwise Cardi says it has no answer |
| Size | About 125 KB, loaded only when it is needed |

We chose this over a wrapper around a big chatbot because a made-up price or deadline can hurt a student.

In the code: the rules are in `source/map/friend/app3.js`, the model in `source/map/friend/client/cardi-model.js` and the look-up in `source/map/friend/client/cardi-wiki.js`.

We also used Claude Code to help write the code, and ElevenLabs to make the music of the promo film.

## See it on your computer

You need [Node.js](https://nodejs.org). There is nothing else to install.

```
node source/serve.mjs
```

Then open http://localhost:8931

## Change something

The pages in the main folder (`index.html`, `map.html` and so on) and everything in `assets/` are **made by the build**. Do not edit them, your change would be overwritten. Edit the files in `source/`, then run:

```
node source/build-site.mjs
```

| I want to change | Edit |
|---|---|
| A page (home, compare, my list, costs and so on) | `source/site/` |
| The home page's countries, subjects and photos | `source/home.mjs` |
| The map page | `source/map/` (read its `README.md` first) |
| Colours, text sizes, buttons | `source/site/site.css` |
| The university data | `source/facts/` and `source/world/` |

## What is in here

| Folder | What |
|---|---|
| `index.html`, `map.html`, ... and `assets/` | The finished website |
| `source/` | What the website is built from, and its tests |
| `logo/` | The logo as SVG and PNG |
| `data/` | The Excel and CSV with the 6,772 universities of the US and the EU, and the scripts that made them |
| `film/`, `film-world/` | How the two promo films were made |
| `UniFinder promo small 720p.mp4` | The promo film, small version. Photo credits are in `UniFinder promo - credits.txt` |

## Working together

1. Install [GitHub Desktop](https://desktop.github.com) and sign in.
2. **File > Clone repository**, and pick `unifinder`.
3. Before you start, press **Fetch origin**, then **Pull origin**. That gets everybody's latest changes.
4. Change files, and look at the result on your computer.
5. Write one line about what you did, press **Commit to main**, then **Push origin**. Now the others can get it.

Tell the others which page you are working on, so two people do not change the same file at the same time.

Pushing here does **not** change the live site. `source/deploy.mjs` puts it online, and it only works on the computer that is signed in to the site's Cloudflare account. Some tests, and the scripts that made the photos and films, also use paths from that computer.
