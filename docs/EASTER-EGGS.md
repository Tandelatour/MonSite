# SiteTan — Easter eggs : « Les sept sceaux »

Statut : 💡 **Idée, rien n'est implémenté** (proposée le 2026-11-26).
Document compagnon de [SPEC.md](SPEC.md) : la DA et les pages validées y restent la référence.

---

## 1. Principe

Une chasse au trésor cachée dans la cathédrale. Chaque indice mène au suivant ; chaque étape réussie rapporte un **sceau**.

- Les sceaux sont mémorisés dans `localStorage` (avec `try/catch` : le site doit fonctionner si le stockage est bloqué).
- Une petite rangée de sceaux, discrète, se remplit en bas de page dès le premier sceau trouvé (invisible avant).
- Tous les sceaux réunis → la **Crypte** s'ouvre.
- Ton : latin de cuisine, voix de bâtisseur, cohérent avec le « Chevalier du code ».

## 2. Les indices

Chaque indice utilise un moyen de dissimulation différent.

| # | Où | Mécanique | Message / effet |
|---|---|---|---|
| 1 | **Console du navigateur** | `console.log` au chargement : ogive en ASCII + message. Point d'entrée de la chasse. | « *Les bâtisseurs signent toujours leur ouvrage. Lisez la pierre.* » |
| 2 | **Commentaire HTML** (`index.html`) | Message en latin ou en chiffres romains à décoder. | Indique la page suivante à fouiller. |
| 3 | **`robots.txt`** | `Disallow: /crypte/  # nihil hic est` (à ajouter dans `seo/prerender.js`) | Fait connaître l'existence de la crypte. |
| 4 | **Texte déchiffré** (`DecryptedText`) | Rarement, pendant le brouillage, les glyphes forment un vrai mot une fraction de seconde. | Le mot est une clé (ex. pour le Scriptorium). |
| 5 | **Revers d'une stèle** (Projets) | Petite marque de tailleur de pierre gravée dans le marbre, cliquable. | Donne un sceau. |
| 6 | **Manuscrit de Contact** | Champ discret façon colophon : « *Quid scriptum est ?* ». Taper `lorem ipsum` (le fond `contact-manuscript-lorem.webp` en est couvert). | Le flou du manuscrit se dissipe, le texte se « décante » en lettres dorées et révèle le vrai message. À intégrer à la refonte de Contact. |
| 7 | **Code Konami** (↑↑↓↓←→←→BA) | Écoute clavier globale. | Rafale de glitch rouge/or sur toute la nef. |

## 3. Pages cachées

| Page | Route | Contenu |
|---|---|---|
| **Chapelle 0 — La Crypte** | `/crypte/` | Récompense finale : coulisses du site (croquis, DA rejetées, ratés) et un message : « *Vous savez fouiller. On devrait travailler ensemble.* » + e-mail. |
| **Le Scriptorium** | `/scriptorium/` | Mini-jeu de déchiffrement : texte chiffré (César ou Vigenère), clé cachée ailleurs sur le site (indice 4). |
| **Le Clocher** | `/clocher/` | Jeu de mémoire type Simon : sonner les cloches dans l'ordre (son facultatif). |
| **Le Reliquaire** | `/reliquaire/` | Vitrine des sceaux trouvés et vides, avec un indice flou pour chacun de ceux qui manquent. |

## 4. Règles

- **Le parcours recruteur reste intact** : rien de bloquant, rien de visible si on ne cherche pas.
- **Accessibilité** : champs avec libellé, focus visible, `prefers-reduced-motion` respecté pour tous les effets.
- Les routes cachées seront lisibles dans le bundle JS : c'est accepté, ça fait partie du jeu.
- **Intro et page À propos sont validées** : aucun indice n'y est ajouté sans l'accord de Tan (idée en attente : cliquer sur les fissures du buste kintsugi).

## 5. Ordre de réalisation proposé

1. **Chaîne minimale** : console (1) → manuscrit `lorem ipsum` (6) → Crypte.
2. Système de sceaux + Reliquaire.
3. Indices restants (2, 3, 4, 5, 7) puis Scriptorium et Clocher.

## 6. Questions ouvertes

- Quel contenu « coulisses » pour la Crypte (croquis, anciennes versions, captures) ?
- Texte exact révélé par le manuscrit.
- Nombre final de sceaux (sept pour le symbole, ou moins si certains indices sont abandonnés).
