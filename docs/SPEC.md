# SiteTan — Spécification

Portfolio de Tan Latour, en ligne sur **https://tanlatour.fr** (Hostinger, site statique).
Ce document est la référence : tout changement de direction artistique ou de page validée passe d'abord par ici.

| Élément | Statut | Depuis |
|---|---|---|
| Direction artistique | ✅ Validée | 2026-11-26 |
| Intro (`src/components/intro/`) | ✅ Validée — ne pas modifier sans demande | 2026-11-21 |
| Page À propos / Parcours (`src/pages/About.tsx`) | ✅ Validée — ne pas modifier sans demande | 2026-11-21 |
| Accueil « La nef » (`src/pages/Nave.tsx`) | 🔧 À améliorer | — |
| Projets + études de cas | 🔧 À améliorer (contenu manquant) | — |
| Contact (`src/pages/Contact.tsx`) | 🚨 À refaire | — |
| Easter eggs ([EASTER-EGGS.md](EASTER-EGGS.md)) | 💡 Idée, non implémentée | 2026-11-26 |

---

## 1. But et public

- **Public principal :** recruteurs et entreprises tech ; secondairement clients et communauté de la reconstitution.
- **Positionnement :** le site sert d'abord à séduire les boîtes de dev. Tan est développeur avant tout ; le graphisme est un plus, la reconstitution et les loisirs restent secondaires.
- **But :** en moins d'une minute, comprendre qui est Tan (développeur logiciel au parcours artistique), voir ses réalisations, et pouvoir le contacter.
- **Ton :** cool et posé, à la première personne, vouvoiement du visiteur. Raconter ce que Tan fait plutôt qu'aligner des qualités (pas de « solide expertise », « dynamisme »…), ne pas se mettre en avant, une touche sentimentale mesurée. Textes réécrits et validés le 2026-11-27.

## 2. Direction artistique ✅ validée

### Concept
**« Chevalier du code » — tech gothique.** Le site est une cathédrale : l'accueil est la **nef**, chaque section est une **chapelle** numérotée en chiffres romains (I. À propos, II. Parcours, III. Projets, IV. Contact). Le code « se décante » en lettres : la technique rencontre le médiéval.

### Couleurs (tokens `.tg` dans `src/styles/site.css`)
| Rôle | Token | Valeur |
|---|---|---|
| Fond nuit | `--ink` / `--ink-2` / `--ink-3` | `#080604` / `#100c08` / `#1a130c` |
| Texte principal (os) | `--bone` | `#eee3d0` |
| Texte secondaire | `--muted` | `#bfb09a` |
| Sépia | `--sepia` / `--sepia-2` | `#2a1d10` / `#5c4426` |
| Or (accent unique) | `--gold` / `--gold-light` / `--gold-dark` | `#c99b42` / `#efd28a` / `#8a6427` |
| Filets | `--line` | `#c99b4245` |

Règles : fond toujours sombre, **l'or est le seul accent** (liens, focus, glyphes, sélection). Seule exception : chaque projet porte ses propres couleurs, relevées sur son logo (`brand` dans `content.ts`), qui teintent sa stèle et sa page.

### Typographie
| Usage | Police |
|---|---|
| Nom / grands titres gothiques | UnifrakturCook, Grenze Gotisch |
| Libellés, navigation, numéros (capitales espacées) | Cinzel |
| Titres éditoriaux, accroches, italiques | Cormorant Garamond |
| Texte courant | Manrope |
| Détails techniques (dates, stack) | DM Mono |

Aucun texte sous 12 px.

### Motifs signature
- **Ogive / lancette** (`.lancet`) : cadre des portraits et des chapelles.
- **Texte déchiffré** (`DecryptedText`, glyphes `01{}[]<>/\#*†✝=;`) : les mots passent par du code doré avant d'apparaître.
- **Glitch** rouge/or sur le nom, en rafales espacées.
- **Stèles de marbre** pour les projets, qu'on peut retourner (face : logo ; revers : pitch + stack).
- **Kintsugi** : buste de marbre noir fissuré et réparé à l'or (page À propos), éclairé par une lumière chaude venue d'en haut, avec un halo doré derrière lui (depuis le 2026-11-28).
- Grain, halo doré et filet central vertical en fond (le haut de l’accueil est en noir uni, sans braises ni rayons, depuis le 2026-11-27).
- **Voile** de transition entre les pages.

### Mouvement et accessibilité
- Animations lentes et solennelles ; tout respecte `prefers-reduced-motion`.
- Focus toujours visible (contour or), lien « Aller au contenu », focus remis sur la page après navigation.
- Tout élément décoratif est `aria-hidden` ; liens externes annoncés « nouvel onglet ».

## 3. Pages

### Intro — ✅ validée
Porte d'arrivée (`ArrivalGate`) pendant le chargement réel (polices, images, relique 3D). Activée par `SHOW_ARRIVAL` dans `App.tsx` (doit être `true` en production). Montrée une seule fois par appareil (`localStorage`, voir `src/app/entered.ts`) ; demande de Tan, 2026-12-30.

### Accueil « La nef » — 🔧 à améliorer
Titre plein écran (nom glitché, devise « Chevalier du code », rôle tapé), puis trois blocs avec lien vers la page complète : À propos (portrait + trois facettes), galerie de projets, e-mail. Simplifiée le 2026-11-28 : la grille des chapelles (doublon du bandeau), les quatre jalons du parcours et la frise des pratiques ont été retirés.

### À propos / Parcours — ✅ validée
Séquence au défilement : le buste kintsugi pivote et se déplace pendant que le texte À propos puis le CV complet défilent. `/parcours/` ouvre la même page directement au CV.

### Projets — 🔧 à améliorer
Liste en alternance stèle / récit, puis « Sur l'établi » pour les projets à venir (`draft`). Chaque projet a une étude de cas (`/projets/<id>/`) aux sections facultatives : contexte, rôle, démarche, difficultés, résultat.
- « Mon boulot » (ELA Software, Quantiplan) est un projet comme les autres, en tête de `PROJECTS` (2026-12-11), avec le logo Quantiplan. Tan ne veut pas de section à part.
- BookyDou (`bookydou`) vient juste après « Mon boulot », avec le lien vers bookydou.com ; demande de Tan, 2026-12-30.
- Études de cas rédigées : « Ce site » (`site-perso`, 2026-11-28) et « Le Hameau » (`le-hameau`, 2026-12-21 : jeu 2D Unity perso, pilote en cours, bloc « Quelques indices » avec ses images pixel art via `clues` dans `content.ts`, images dans `public/media/projects/le-hameau/`).
- Captures avant / après (`beforeAfter` dans `content.ts`, comparées au curseur) : uniquement pour « Ce site », ancien WordPress tanlatour.fr face au nouveau site. Images dans `public/media/projects/site-perso/`.
- « Dessiner pour les autres » (`dessins`, 2026-12-22) : anciens dessins de Tan, avec sa carte sur la page Projets, mais **pas dans « La collection »** de l'accueil, à la demande de Tan (`hiddenFromHome`). Sur sa page, les dessins (`drawings` dans `content.ts`) sont posés librement, **sans cadre**, pour casser l'effet de blocs ; le premier remplace la stèle dans l'en-tête, et le poisson du bas est immobile, puis s'anime et nage au clic (`moving`) : il sort de l'écran à droite et revient par la gauche.

### Contact — 🚨 à refaire
Aujourd'hui : seulement l'adresse e-mail sur fond de manuscrit. Attendu : e-mail, liens GitLab et LinkedIn, CV en PDF téléchargeable, mise en scène cohérente avec la DA (piste à choisir : sceau, autel ou colophon).

## 4. Contraintes techniques

- **Stack :** React 19, TypeScript, Vite, GSAP, Motion, three.js. Contenu éditable dans `src/config/content.ts`.
- **Routage :** vraies URL (`/projets/bookydou/`) via l’History API. Le build génère une page HTML par route (`seo/prerender.js`) : balises propres, texte lisible sans JS, `404.html`, `sitemap.xml`, `robots.txt`. Les anciens liens `#/…` sont redirigés au démarrage.
- **SEO :** titres, descriptions, données structurées (Person, WebSite, ProfilePage, CreativeWork…) dans `src/config/seo.ts` ; image de partage `public/media/og-image.png` ; `.htaccess` (HTTPS, 404, cache, compression).
- **Déploiement :** `yarn build`, puis zip de `dist/` envoyé sur Hostinger.
- **Qualité :** `yarn typecheck`, `yarn lint` et `yarn build` doivent passer avant chaque mise en ligne.

## 5. Reste à faire (par priorité)

1. ~~**Nettoyage**~~ ✅ fait le 2026-11-26 : composants, hooks, CSS, médias, données et dépendances inutilisés supprimés.
2. ~~**Performances**~~ ✅ fait le 2026-11-27 : three.js chargé à part (préchargé pendant l'intro), `relic.glb` compressé en meshopt (9,6 → 2,5 Mo), textures et fond Contact en WebP (9,1 → 0,9 Mo), cartes de rugosité/métal inutiles retirées. Deuxième passe le 2026-12-23 : maillage du buste allégé (2,5 → 0,9 Mo), marbre des stèles calculé dans un worker, versions « -800.webp » des dessins et captures pour téléphone (`small` dans `content.ts`).
3. **Contenu :** ~~texte À propos obsolète~~ ✅ réécrit le 2026-11-27. Reste à rédiger les études de cas, dans le même ton (§1).
4. **Contact :** refaire la page (voir §3).
5. **SEO et partage :** fait (voir Routage et SEO). Reste : déclarer le site dans Google Search Console et Bing Webmaster Tools.
6. **Outillage :** ESLint ne vérifie que les fichiers `.js`/`.jsx`, donc aucun fichier du site ; ajouter `typescript-eslint` (bloqué : il ne supporte pas encore TypeScript 7).
