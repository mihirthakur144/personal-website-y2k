# Personal site

A one-window personal site: text, a menu, pictures and a pixel avatar.
Plain HTML, CSS and JavaScript, with nothing to install or build.

## Look at it

Open `index.html` in a browser. The song only plays inside the page when the site is served from a web address, because YouTube blocks pages opened from disk.
To try it on your computer, run `python3 -m http.server` in this folder and open http://localhost:8000.

## Fill it in

Edit `content.js`. It holds your name, home page, projects, music recommendations, links and pictures.

- Pictures go in `images/`. They show at 4:3, so wider or taller ones are cropped.
- Videos (`.mp4`) go in `images/` too. Keep them well under 100 MB, the most GitHub accepts.
- Your CV is in `files/`. To change it, replace the file or point `cv` in `content.js` at a new one.

## What each file does

| File | Job |
| --- | --- |
| `content.js` | Your words, links and pictures |
| `index.html` | The page structure |
| `style.css` | The look |
| `page.js` | Menu, text and enlarging pictures |
| `avatar.js` | The avatar reading with tea and music |
| `avatar-walking.js` | The first avatar, who walks around. Set `avatar` to `"walking"` in `content.js` to use him |
| `assets/` | Pixel graphics |

## Put it online

It works on any static host. With GitHub Pages: Settings > Pages, deploy from a branch, `main`, root folder.
Pages on a private repository needs a paid GitHub plan.
