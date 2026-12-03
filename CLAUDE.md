# Site de Tan Latour (tanlatour.fr)

Site vitrine React + Vite + three.js, en français. Gestionnaire de paquets : **yarn 1** (`yarn dev`, `yarn build`).

## Déploiement
- Tout push sur `main` déclenche `.github/workflows/deploy.yml` : vérification des secrets, build, puis envoi de `dist/` sur Hostinger en FTP. Pousser sur `main` = mettre le site en ligne.
- Ne pousser sur `main` que lorsque Tan le demande. Lancer `yarn build` avant pour vérifier que ça compile.
- `dist/` n'est plus versionné : il est généré par la CI.
- `SHOW_ARRIVAL` dans `src/app/App.tsx` doit rester à `true` sur `main` (la CI bloque sinon). On peut le passer à `false` pour développer, mais jamais dans un commit sur `main`.
- Les URL sont réelles (`/a-propos/`, `/projets/<id>/`) : `seo/prerender.js` génère un `index.html` par route, plus `404.html`, `sitemap.xml` et `robots.txt`. `public/.htaccess` gère HTTPS, le cache et le 404. `SITE_URL` est défini dans `src/config/seo.ts`.

## Références
- `docs/SPEC.md` est la référence du site : DA « tech gothique / Chevalier du code » validée le 2026-11-26 (couleurs, polices, motifs, statut de chaque page, reste à faire). La lire avant tout changement visuel et ne pas s'écarter de la DA sans demande. Mettre à jour le tableau des statuts quand une page est validée.
- `docs/EASTER-EGGS.md` : les easter eggs.
- Tan peut aussi donner ses consignes dans une page Notion : la lire si elle est mentionnée.

## Ce qui est validé : ne pas y toucher sans demande explicite
- **L'intro** (`src/components/intro/` : Intro.tsx, ArrivalGate.tsx), jugée « parfaite ». En modifiant du code partagé (hooks, effets, `config/content.ts`, `App.tsx`), vérifier que l'intro n'est pas affectée.
- **La page À propos / Parcours** (`src/pages/About.tsx`, séquence du buste kintsugi / RelicViewer) : la mise en scène est figée et les textes sont validés.
- Le reste (Nef/accueil, Projets, études de cas, Contact, cadre) est à améliorer.

## Règles de travail
- **Composants React Bits** : quand Tan en cite un, copier le vrai code source (GitHub `DavidHDev/react-bits`, `src/ts-default/Components/<Nom>/<Nom>.tsx` + `.css`) tel quel dans `src/components/reactbits/`. Personnaliser uniquement par les props et par du CSS côté appelant. Ne jamais le réécrire « maison ».
- **Projets** : chaque projet, y compris les nouveaux, doit avoir sa carte avec son logo (`brand.logo` ou emblème) bien cadré dans la bande défilante de l'accueil (ProjectGallery, qui lit `PROJECTS`). Vérifier l'accueil, pas seulement la page Projets.

## Ton des textes
- Un site « musée de moi » qui ne fait pas égocentrique : ton cool et posé, phrases simples, détails concrets, petite touche d'humour, crédit aux autres, vouvoiement.
- Sentimental mesuré : une phrase discrète sur sa grand-mère et son premier PC, pas plus.
- Le site vise les boîtes de dev. L'informatique est le sujet principal, le côté artistique est un apport (« l'œil en plus »).
- Tan est en poste chez ELA Software : ne jamais écrire qu'il cherche un emploi ou qu'il est « ouvert aux propositions ». Parler d'ELA de façon générale et positive.
- Ne pas parler directement du tatouage dans les textes de présentation : dire « dessin », « artiste », « dessiner pour les autres ». Le mot reste seulement dans les entrées factuelles du CV.
- Raconter ce qu'il fait plutôt que lister des qualités (pas de « solide expertise », pas de « dynamisme »). Ne jamais reprendre de contenu de ses textes ou PDF perso.
