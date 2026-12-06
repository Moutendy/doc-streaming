# Streaming Platform — documentation d'intégration

Site de documentation statique (HTML / CSS / JS, sans compilation) qui explique comment intégrer, service par service,
la plateforme de streaming dans une application **Angular + Spring Boot** :

| Page | Contenu |
| --- | --- |
| `index.html` | Accueil, présentation des services |
| `demarrage.html` | Configuration Spring Boot (OAuth2 client credentials, `RestClient`), briques Angular communes (WHIP / WHEP, canal temps réel) |
| `directs.html` | Directs : un diffuseur, des spectateurs |
| `conferences.html` | Conférences / cours : animateur, main levée, prise de parole |
| `appels.html` | Appels audio / vidéo 1-à-1 |
| `messages.html` | Messages directs : texte, vocaux, fichiers |
| `webhooks.html` | Réception et vérification des webhooks signés |
| `reference.html` | Codes d'erreur, quotas, liste de contrôle sécurité, FAQ |

## Voir le site en local

La recherche charge les autres pages : servez le dossier en HTTP plutôt que de l'ouvrir en `file://`.

```bash
python -m http.server 5600
# puis http://localhost:5600
```

## Publication (GitHub Pages)

*Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`*.
Le fichier `.nojekyll` sert les fichiers tels quels.

## Structure

```
assets/css/style.css   thème (variables CSS en tête de fichier : couleurs, rayons, polices)
assets/js/site.js      en-tête, menu, sommaire, recherche, coloration du code, onglets, thème sombre
assets/img/            favicon
*.html                 une page par sujet
```

- Le menu et la navigation précédent / suivant sont définis une seule fois, dans `NAV` (`assets/js/site.js`).
- Un bloc de code s'écrit `<script type="text/plain" class="code" data-lang="java" data-file="Chemin.java">…</script>`
  (le code n'a pas besoin d'être échappé). Langages : `java`, `ts`, `js`, `html`, `css`, `json`, `yaml`, `bash`.
- Des onglets : `<div class="tabs"><section data-tab="Composant">…</section><section data-tab="Template">…</section></div>`.

## Conventions

- Les adresses `api.example.com` et `auth.example.com` sont des exemples : chaque intégrateur utilise celles reçues de l'administrateur.
- Aucun secret, identifiant client réel ou adresse d'infrastructure dans ce dépôt.
