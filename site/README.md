# TTH Business

Static site — original content, navy/gold theme.

Pages: `index.html` (home), `services/`, `about/`, `contact/`
Shared stylesheet: `assets/theme.css` — brand images: `assets/img/`

No JavaScript, no forms, no external requests. Pure HTML + CSS.

## Deploy

Static hosting (Netlify/Vercel publish dir: `site/`), or Docker:

```bash
docker build -t tth-site .
docker run -p 8080:80 tth-site
```
