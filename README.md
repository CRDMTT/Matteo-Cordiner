# Matteo Cordiner — Videographer

Multipage static portfolio built with HTML, CSS, and JavaScript. No build step or dependencies are required.

## Main files

- `index.html`: homepage with the hero video.
- `work.html`: filterable grid of all projects.
- `overview.html`: complete project list with links to detail pages.
- `about.html`: about information and contact details.
- `project.html`: project detail template, selected by Vimeo ID in the URL.
- `style.css`: responsive layout and styling.
- `script.js`: menu, portfolio filters, overview, custom Vimeo player, gallery, and contact links.
- `config.js`: contact details, videos, and hero Vimeo URL.
- `.nojekyll`: prevents Jekyll processing on GitHub Pages.
- `media/hero.mp4`: suggested path for a local background video (add the file if needed).

## Updating videos

Edit `VIDEOS` in `config.js`. For each video, add its Vimeo ID, category (`motorsport`, `weddings`, `brand`, or `color`), and display title. For unlisted videos, also add the Vimeo hash.

Each project in Work links to `project.html?id=VIMEO_ID`. Preview images are loaded from Vimeo. To add custom stills to a project, provide a `stills` array with image paths; if none is provided, the Vimeo thumbnail is used.

The video in `SITE.heroVideo` plays in the homepage hero as a silent, non-interactive looping background. A local video file path can also be used.

## Publishing with GitHub Pages

The entry page is `index.html` in the repository root. To enable Pages, open the repository's **Settings → Pages**, select **Deploy from a branch**, then choose `main` and `/ (root)`.

The repository is public and GitHub Pages publishes the site from `main` / root. Current site URL: https://crdmtt.github.io/Matteo-Cordiner/. The source code is also public.

## Custom domain

Once you have chosen a domain:

1. Add it under **Settings → Pages → Custom domain**.
2. Configure the DNS records provided by GitHub with your domain registrar.
3. After DNS verification, enable **Enforce HTTPS**.

Do not add a `CNAME` file until you have chosen a domain.
