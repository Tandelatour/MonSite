# SiteTan — Spécification

Portfolio de Tan Latour, en ligne sur **https://tan.tanlatour.fr** (Hostinger, site statique).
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
- **But :** en moins d'une minute, comprendre qui est Tan (développeur logiciel au parcours artistique), voir ses réalisations, et pouvoir le contacter.
- **Ton :** chaleureux, à la première personne, vouvoiement du visiteur.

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
- **Kintsugi** : buste de marbre noir fissuré et réparé à l'or (page À propos).
- **Braises**, grain, halo doré et filet central vertical en fond.
- **Voile** de transition entre les pages.

### Mouvement et accessibilité
- Animations lentes et solennelles ; tout respecte `prefers-reduced-motion`.
- Focus toujours visible (contour or), lien « Aller au contenu », focus remis sur la page après navigation.
- Tout élément décoratif est `aria-hidden` ; liens externes annoncés « nouvel onglet ».

## 3. Pages

### Intro — ✅ validée
Porte d'arrivée (`ArrivalGate`) pendant le chargement réel (polices, images, relique 3D). Activée par `SHOW_ARRIVAL` dans `App.tsx` (doit être `true` en production).

### Accueil « La nef » — 🔧 à améliorer
Titre (nom glitché, devise « Chevalier du code », rôle tapé), quatre chapelles, puis un résumé de chaque chapelle avec lien vers la page complète : portrait + trois facettes, quatre jalons, galerie de projets, frise des pratiques, e-mail.

### À propos / Parcours — ✅ validée
Séquence au défilement : le buste kintsugi pivote et se déplace pendant que le texte À propos puis le CV complet défilent. `#/parcours` ouvre la même page directement au CV.

### Projets — 🔧 à améliorer
Liste en alternance stèle / récit, puis « Sur l'établi » pour les projets à venir (`draft`). Chaque projet a une étude de cas (`#/projets/<id>`) aux sections facultatives : contexte, rôle, démarche, difficultés, résultat.
- Aucune étude de cas n'est encore rédigée (`caseStudy`).
- Pas encore de captures d'écran des projets.

### Contact — 🚨 à refaire
Aujourd'hui : seulement l'adresse e-mail sur fond de manuscrit. Attendu : e-mail, liens GitLab et LinkedIn, CV en PDF téléchargeable, mise en scène cohérente avec la DA (piste à choisir : sceau, autel ou colophon).

## 4. Contraintes techniques

- **Stack :** React 19, TypeScript, Vite, GSAP, Motion, three.js. Contenu éditable dans `src/config/content.ts`.
- **Routage :** en hash (`#/projets/bookydou`), sans configuration serveur.
- **Déploiement :** `yarn build`, puis zip de `dist/` envoyé sur Hostinger.
- **Qualité :** `yarn typecheck`, `yarn lint` et `yarn build` doivent passer avant chaque mise en ligne.

## 5. Reste à faire (par priorité)

1. ~~**Nettoyage**~~ ✅ fait le 2026-11-26 : composants, hooks, CSS, médias, données et dépendances inutilisés supprimés.
2. **Performances :** charger la page À propos (three.js) à part ; compresser `relic.glb` (9,2 Mo) ; passer les PNG lourds en WebP/AVIF.
3. **Contenu :** le texte de la page À propos (`PROFILE.about`) dit encore « à la recherche d'une alternance » alors que Tan est en poste chez ELA Software depuis 2024. Page validée : à corriger seulement avec l'accord de Tan. Rédiger aussi les études de cas.
4. **Contact :** refaire la page (voir §3).
5. **SEO et partage :** ajouter les balises Open Graph ; envisager de vraies URL (`.htaccess`) à la place du hash.
6. **Outillage :** ESLint ne vérifie que les fichiers `.js`/`.jsx`, donc aucun fichier du site ; ajouter `typescript-eslint`.
