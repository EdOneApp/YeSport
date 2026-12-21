# YESPORT Academy · site web

Site vitrine et boutique de YESPORT (académie de football et équipements sportifs, Abidjan).
Vite + React + TypeScript + Tailwind v4, animations GSAP/ScrollTrigger, Lenis, Framer Motion, 3D Three.js / React Three Fiber.

## Lancer en local

```bash
npm install
npm run dev
```

## Construire

```bash
npm run build                      # site servi à la racine
BASE_PATH=/nom-du-depot/ npm run build   # site de projet GitHub Pages
```

`dist/404.html` et `dist/.nojekyll` sont générés pour que les liens directs marchent sur GitHub Pages.

## Déploiement

Le workflow `.github/workflows/deploy.yml` publie à chaque push sur `main`.
Dans le dépôt : Settings → Pages → Source : **GitHub Actions**, domaine personnalisé `yesport.myoctogone.com`, puis « Enforce HTTPS ».
DNS : enregistrement CNAME `yesport` → `edoneapp.github.io` chez le gestionnaire de myoctogone.com.

## À compléter par le client

Tout est dans `src/lib/config.ts`, `src/data/*.ts` et les emplacements « Photo à remplacer » :

- numéro WhatsApp à confirmer (`SITE.whatsapp`), e-mail, adresse exacte, horaires
- logo officiel (une recréation vectorielle est utilisée en attendant)
- photos et vidéos (aucune photo d'enfant réel n'est utilisée)
- catalogue réel et prix (les produits actuels sont des exemples)
- noms des encadrants, profils joueurs (avec accord parental), chiffres, témoignages, partenaires

Les contenus d'exemple sont signalés comme tels sur le site.

## Phase 2 (hors GitHub Pages, demande un serveur)

Paiement en ligne (Mobile Money, carte), comptes et espace membre, tableau de bord admin, CMS,
suivi réel des dossiers d'inscription, gestion des profils joueurs avec validation parentale,
notifications, newsletter, statistiques.
Aujourd'hui, commandes et formulaires partent par WhatsApp.
