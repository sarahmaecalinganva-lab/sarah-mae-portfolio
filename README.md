# Sarah Mae F. Calingan — Portfolio

Static website (HTML, CSS, JavaScript). No build step.

## Run in VS Code
1. Open this folder in VS Code (File > Open Folder).
2. Install the **Live Server** extension, right-click `index.html`, choose **Open with Live Server**.
   (Or just double-click `index.html` to open it in a browser.)

## Structure
- `index.html` — page content
- `css/style.css` — styles, colors are variables at the top (`--black`, `--wine`, `--crimson`, `--red`)
- `js/main.js` — animations, timeline, sliding showcase, viewer
- `assets/images/` — all project images (named `NN-category-title.jpg`)

## Edit a project
Projects live in `index.html` inside `<div id="src">`. Each `<figure class="g">` has `data-c` (web, video, design, books, proof), `data-t` (title), `data-k` (client) and `data-g` (tags). Add a new one by copying a figure and pointing `src` to a new image in `assets/images/`.

Contact: sarahmaecalinganva@gmail.com
