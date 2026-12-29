# CookNote

Application mobile de recettes, de liste de courses et de carnet de cuisine. Tout fonctionne sans serveur et sans connexion : le catalogue est intégré à l'app, et les données de chaque utilisateur restent sur son téléphone.

| Bienvenue | Découvrir | Recette |
| --- | --- | --- |
| ![Page de bienvenue](docs/screenshots/bienvenue.png) | ![Découvrir](docs/screenshots/decouvrir.png) | ![Détail d'une recette](docs/screenshots/recette.png) |

| Courses | Partage par QR code | Profil, thème sombre |
| --- | --- | --- |
| ![Liste de courses](docs/screenshots/courses.png) | ![Partage par QR code](docs/screenshots/partage-qr.png) | ![Profil en thème sombre](docs/screenshots/profil-sombre.png) |

## Type de projet

**React Native CLI** (React Native 0.89, React 19, TypeScript strict), sans Expo. Le code natif Android et iOS est dans le dépôt. L'app a été testée sur Android ; la partie iOS est configurée, mais n'a pas été testée.

## Choix de navigation : React Navigation

- Le projet est en CLI. Expo Router dépend d'Expo, alors que React Navigation s'installe directement.
- Le flux public / privé se lit dans un seul fichier, `RootNavigator` : les écrans déclarés dépendent de la session.
- Les paramètres de chaque écran sont vérifiés par TypeScript (`src/navigation/types.ts`).

```
RootNavigator (Stack)
├── sans session : AuthStack (Accueil → Connexion, Inscription)
└── avec session
    ├── AppTabs
    │   ├── Découvrir : Découvrir → Catégorie → Détail
    │   ├── Mes recettes : Liste → Formulaire → Détail
    │   ├── Courses
    │   └── Carnet : Liste → Nouvelle entrée → Détail
    ├── Profil
    └── Scanner un QR code (modale)
```

## Installation

Il faut Node.js 22.11 ou plus, un JDK 17 ou 21 et le SDK Android ([guide officiel](https://reactnative.dev/docs/set-up-your-environment)).

```sh
npm install
```

## Lancement

Avec un téléphone branché en USB (débogage USB activé) ou un émulateur :

```sh
npm start          # terminal 1 : Metro
npm run android    # terminal 2 : compile, installe et ouvre l'app
```

Vérifications :

```sh
npm test
npm run typecheck
npm run lint
```

APK de production, qui fonctionne sans Metro :

```sh
cd android
./gradlew assembleRelease
```

L'APK est créé dans `android/app/build/outputs/apk/release/`. La clé de signature n'est pas dans le dépôt : Gradle la cherche dans `~/.cooknote/keystore.properties` et, si elle n'existe pas, signe avec la clé de test d'Android.

## Fonctionnalités

- **Comptes** : inscription, connexion et session conservée. Le mot de passe est haché (PBKDF2, un sel par compte).
- **Découvrir** : recette du jour, catégories, recherche dans les titres et les ingrédients, filtres.
- **Recette** : quantités recalculées pour 1 à 8 personnes, favoris, ajout aux courses.
- **Mes recettes** : favoris et recettes créées, avec photo.
- **Courses** : liste par recette, articles à cocher, compteur.
- **Carnet** : plats réalisés avec photo, date, note et commentaire. La recette se choisit dans une liste ou avec un QR code.
- **Profil** : statistiques, thème clair ou sombre, simulation d'erreurs.

Bonus : partage d'une recette par QR code, ingrédients identiques fusionnés dans les courses, export et import de ses recettes en JSON, suppression du compte et de ses données, tests unitaires.

Des QR codes de test sont dans [`docs/qr-codes`](docs/qr-codes) : deux recettes du catalogue et un identifiant inconnu.

## Architecture

```
src/
├── components/    atoms, molecules, organisms, templates (AppLayout)
├── screens/       un dossier par partie de l'app
├── navigation/    navigateurs et types des paramètres
├── store/         stores Zustand et adaptateur MMKV
├── repositories/  catalogue, photos et fichiers JSON
├── hooks/  theme/  types/  utils/
```

Un écran ne lit jamais le JSON ni MMKV : il passe par un store, qui passe par un repository ou par le middleware `persist`. Chaque utilisateur a ses propres clés MMKV (`favorites:<userId>`, `recipes:<userId>`…). L'écran de démarrage n'est masqué qu'une fois ces données relues.

## Limites

- Les comptes sont locaux : ils séparent les utilisateurs d'un même téléphone, mais ne remplacent pas une authentification par un serveur. Un mot de passe oublié ne peut pas être récupéré.
- MMKV n'est pas chiffré ici et ne remplace pas une base de données de production.
- Un QR code contient seulement l'identifiant de la recette. Celui d'une recette personnelle n'est reconnu que par un compte qui possède cette recette.
- L'export JSON ne contient pas les photos.

## Répartition des tâches

Projet réalisé en solo, sans binôme.
