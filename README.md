# Christmas 2026 & Happy New Year 2027

A responsive English holiday greeting card from Wen, made with plain HTML, CSS and JavaScript. No build step or external dependencies are needed.

## Preview locally

Open `index.html` in a modern browser. For a local static server, run `python -m http.server 8000` in this folder and visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a GitHub repository and add `index.html`, `style.css`, `script.js`, `SDD.md`, and this README to its root.
2. Push the files to the branch you want to publish (for example, `main`).
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select your branch and **/(root)**, then save.
5. When GitHub Pages publishes the site, open the URL shown in that Pages section. A project site usually uses `https://USERNAME.github.io/REPOSITORY/`.

The site uses relative asset paths, so it works from a repository subpath as well as a custom domain. Changes pushed to the selected branch are published by GitHub Pages.

## Accessibility and controls

Use **Open Christmas Card** to reveal or close the greeting, **Welcome 2027** to switch themes, and **Replay Animation** to replay the scene. All controls are native buttons and work with a keyboard. Decorative motion is reduced when the visitor has enabled `prefers-reduced-motion`.
