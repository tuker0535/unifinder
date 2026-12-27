# UniFinder

Find a university anywhere in the world: 38,703 universities and campuses in 216 countries, on a map, in lists, and side by side.

Live site: https://unifinder-web.pages.dev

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
