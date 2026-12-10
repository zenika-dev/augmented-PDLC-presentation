# Augmented PDLC Kit — POC

Kit d'atelier de consultant : un diagnostic du cycle de livraison produit (douleurs et
cas d'usage IA par étape, graphe étapes > registres > responsabilités > niveaux du
système viable, ateliers) et une vue Raconter qui joue le deck 3D du PDLC augmenté
avec les données collectées.

Destiné à rejoindre le dépôt public github.com/zenika-dev/augmented-PDLC-presentation
sous `labs/integer-orga-steps/`, par une PR depuis la branche `feature/evolutions`.

## Fichiers

- `index.html` : le kit (interface, styles, référentiel, logique), autonome.
- `deck.html` : le deck 3D en français, autonome, chargé en iframe ; reçoit les données
  par `window.name` et ne les rend qu'en texte (`textContent`). Ses blocs
  `<style id="deck-css">` et `<script id="deck-engine">` sont des copies figées, non
  minifiées, du framework et du deck du dépôt : ne pas les modifier ici ; un besoin les
  concernant se signale, il ne se patche pas. Ils restent dans la page : un module en
  fichier séparé est bloqué par Chrome en `file://`.
- `tests/` : vérification headless (`import-export.mjs`) ; captures et fixtures dans
  `tests/out/`, ignoré par git.

## Périmètre (obligatoire)

1. On n'écrit que dans ce dossier. Ailleurs : lecture seule, et seulement si nécessaire.
2. Dans le dépôt, la seule écriture autorisée est l'ajout de `labs/integer-orga-steps/`
   au moment de la livraison. Aucun fichier existant n'est modifié, renommé ou supprimé
   (`framework/`, `decks/`, `brand/`, `dist/`, `.github/`, `.claude/`, `CLAUDE.md`,
   `package*.json`, racine).
3. `framework/` est intouchable : un besoin qui le concerne s'arrête et se signale.
4. Ni `npm run build` ni `npm install` dans le dépôt : ils réécrivent `dist/` et
   `package-lock.json`.

## Git (obligatoire)

5. Ce dossier a son propre git local (`main`), jamais poussé tel quel.
6. Dans le dépôt, tout se fait sur `feature/evolutions`. Jamais de commit, merge ou push
   sur `main`.
7. Seul push autorisé : `git push -u origin feature/evolutions`. Jamais `--all`,
   `--mirror`, ni les branches d'archive `feat/*`.
8. Pas de commit ni de push sans accord explicite, à chaque fois ; relire `git diff`
   avant de stager.
9. La PR s'ouvre en draft. Elle signale : l'écart à la règle « push only `main` » du
   dépôt, et que les blocs `deck-css` / `deck-engine` de `deck.html` sont des copies
   figées du framework.

## Confidentialité (le dépôt est public)

10. Avant tout push : `npm run check:private` à la racine du dépôt (lecture seule), puis
    recherche de noms de clients, tarifs, e-mails personnels, références à des documents
    internes ou clients.
11. Rien de privé dans ce dossier ; les données du scénario `DEMO` sont fictives et le
    restent. Rien dans `editions/`.

## Fonctionnement

- Hors artefact Claude, le kit doit marcher seul : données dans `localStorage`, partage
  par export / import JSON. La synchro `window.claude.use('db')` n'est qu'un bonus quand
  le kit tourne en artefact ; son absence ne doit jamais rien casser.
- Format d'échange : `{kit: "augmented-pdlc", format: 1, exportedAt, hyp, client, names}`.
  Tout changement de forme incrémente `format`.
- Import : tout est filtré (étapes et rôles connus, valeurs prévues, notes ≤ 2000,
  porteurs ≤ 80, fichier ≤ 1 Mo) et jamais rendu en HTML. Fusion champ par champ :
  valeurs en place gardées, champs vides complétés, notes nouvelles ajoutées, conflits
  comptés.
- S'ouvre par double-clic (`file://`) comme servi en HTTP. Connexion internet requise :
  three.js (jsDelivr) et Nunito (Google Fonts) viennent de CDN ; sans eux, le deck
  affiche sa version de lecture et le message d'erreur.

## Qualité

12. Pied de page : `© ZENIKA 2026 · Tous droits réservés`. Accents intacts, pas
    d'ombre portée, Nunito et le dégradé #EE2238 → #BF1D67 de la charte.
13. Vérifier dans un Chrome headless servi en HTTP, captures regardées (attendre la fin
    des animations), pas seulement le texte, en HTTP et en `file://`. Aucune erreur JS
    hors `favicon.ico`.
    Vérifier : `cd tests && npm install && npm test` (Chrome requis ; autre chemin :
    `CHROME=/chemin/vers/chrome npm test`).
14. Ne jamais inventer de métrique ; ne rien déclarer « production-ready » : dire
    « non testé », « MVP » ou « à valider ».
