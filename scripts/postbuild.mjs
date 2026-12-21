// Après le build : 404.html qui renvoie vers l'application (routes profondes sur GitHub Pages) et .nojekyll.
import { writeFileSync } from 'node:fs'
const base = process.env.BASE_PATH || '/'
writeFileSync('dist/404.html', `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>YESPORT Academy</title>
<script>sessionStorage.setItem('yesport-redirect', location.pathname + location.search + location.hash); location.replace(${JSON.stringify(base)});</script>
</head><body></body></html>`)
writeFileSync('dist/.nojekyll', '')
console.log('404.html et .nojekyll écrits (base ' + base + ')')
