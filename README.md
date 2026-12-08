# 🧺 Valofrip — Vinted → Leboncoin + Beebs

**Une extension Chrome qui republie une annonce Vinted sur Leboncoin et Beebs, sans tout retaper.**

Vous ouvrez une annonce sur Vinted, vous cliquez sur un bouton, et le formulaire Leboncoin (ou Beebs) se remplit tout seul. Vous n'avez plus qu'à vérifier et publier.

> ✋ **L'extension ne publie jamais rien à votre place.** Elle remplit les champs. C'est toujours vous qui cliquez sur « Publier ».

---

## 📑 Sommaire

| | Section | Pour qui ? |
|---|---|---|
| 1 | [En 30 secondes](#1--en-30-secondes) | Tout le monde |
| 2 | [Installer l'extension (5 étapes)](#2--installer-lextension-5-étapes) | Première utilisation |
| 3 | [Publier sur Leboncoin](#3--publier-sur-leboncoin) | Usage quotidien |
| 4 | [Publier sur Beebs](#4--publier-sur-beebs) | Usage quotidien |
| 5 | [Ce que l'extension remplit toute seule](#5--ce-que-lextension-remplit-toute-seule) | Pour comprendre |
| 6 | [Mettre à jour l'extension](#6--mettre-à-jour-lextension) | Quand le code change |
| 7 | [Ça ne marche pas ? (FAQ)](#7--ça-ne-marche-pas--faq) | En cas de souci |
| 8 | [Modifier les règles (adresse, poids…)](#8--modifier-les-règles) | Pour adapter |
| 9 | [Comment c'est construit](#9--comment-cest-construit) | Pour les curieux |
| 10 | [Petit lexique](#10--petit-lexique) | Si un mot bloque |

---

## 1 · En 30 secondes

```
   VINTED                         LEBONCOIN / BEEBS
┌──────────────────┐            ┌──────────────────────────┐
│ Annonce          │   1 clic   │ Formulaire déjà rempli : │
│ « T-shirt vert … │ ─────────► │ titre, prix, photos,     │
│  [Envoyer vers   │            │ catégorie, adresse,      │
│   Leboncoin]     │            │ poids, marque, état      │
│  [⚡️ Exporter    │            │                          │
│   vers Beebs]    │            │ → vous vérifiez, publiez │
└──────────────────┘            └──────────────────────────┘
```

- ✅ **Titre, description, prix, photos** : repris de Vinted.
- ✅ **Catégorie, adresse, poids du colis, marque, état** : remplis automatiquement sur Leboncoin, selon les [règles Valofrip](#5--ce-que-lextension-remplit-toute-seule).
- ✅ **Gratuit, local, privé** : rien n'est envoyé ailleurs que sur Vinted, Leboncoin et Beebs.

---

## 2 · Installer l'extension (5 étapes)

> ⏱️ Comptez environ 3 minutes. Il ne faut le faire **qu'une seule fois** par ordinateur.

### ☑️ Avant de commencer

- [ ] Vous utilisez **[Google Chrome](https://www.google.com/chrome/)**. Brave et Edge marchent aussi.
- [ ] Vous êtes sur un **ordinateur**. Les extensions ne fonctionnent pas sur téléphone.

### Étape 1 — Télécharger l'extension

👉 **[Cliquez ici pour télécharger le ZIP](https://github.com/maxime176/valofrip-vinted-export/archive/refs/heads/main.zip)**

Vous pouvez aussi passer par la page du dépôt : bouton vert **`<> Code`** puis **`Download ZIP`**.

> 💡 Si le lien affiche « 404 », c'est que vous n'êtes pas connecté à GitHub avec un compte qui a accès à ce dépôt privé. Connectez-vous, puis recliquez.

### Étape 2 — Décompresser et ranger le dossier

1. Double-cliquez sur le fichier **`valofrip-vinted-export-main.zip`** dans vos Téléchargements.
2. Un dossier **`valofrip-vinted-export-main`** apparaît.
3. **Déplacez-le à un endroit où il restera**, par exemple dans **Documents**.

> ⚠️ **Important :** Chrome lit l'extension **directement dans ce dossier**. Si vous le supprimez ou le déplacez plus tard, l'extension disparaît. Ne le laissez donc pas dans Téléchargements si vous videz ce dossier régulièrement.

### Étape 3 — Ouvrir la page des extensions de Chrome

1. Ouvrez un nouvel onglet Chrome.
2. Copiez-collez cette adresse dans la barre d'adresse, puis appuyez sur Entrée :

   ```
   chrome://extensions
   ```

> 💡 GitHub ne permet pas de cliquer directement sur les liens `chrome://` : il faut copier-coller l'adresse.

### Étape 4 — Activer le « Mode développeur »

En **haut à droite** de la page, activez l'interrupteur **Mode développeur**. Il devient bleu.

Trois nouveaux boutons apparaissent en haut à gauche : *Charger l'extension non empaquetée*, *Empaqueter l'extension*, *Mettre à jour*.

> ❓ *Pourquoi « développeur » ?* Cette extension n'est pas publiée sur le Chrome Web Store, donc Chrome demande ce mode pour l'installer à la main. C'est sans danger. Voir le [guide officiel de Google](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked).

### Étape 5 — Charger le dossier

1. Cliquez sur **Charger l'extension non empaquetée**.
2. Dans la fenêtre qui s'ouvre, allez **dans** le dossier `valofrip-vinted-export-main`. C'est celui qui contient le fichier `manifest.json`.
3. Cliquez sur **Sélectionner**.

### ✅ C'est installé !

Une carte **« Valofrip — Vinted → Leboncoin + Beebs »** apparaît, avec l'interrupteur activé.

Pour l'avoir sous la main, **épinglez-la** :

1. Cliquez sur la pièce de puzzle 🧩 à droite de la barre d'adresse.
2. Cliquez sur la punaise 📌 à côté de l'extension.

> 🔁 **Vous aviez les anciennes extensions** « Vinted -> Leboncoin » ou « Vinted → Beebs » ? **Désactivez-les** sur la même page `chrome://extensions`, sinon chaque bouton apparaîtra en double sur Vinted.

---

## 3 · Publier sur Leboncoin

| # | Où ? | Quoi faire |
|---|---|---|
| 1 | **[Vinted](https://www.vinted.fr)** | Ouvrez la **page de l'article**, pas la liste du dressing. |
| 2 | Vinted | Cliquez sur le bouton orange **Envoyer vers Leboncoin**, sous le titre. |
| 3 | **[Leboncoin → Déposer une annonce](https://www.leboncoin.fr/deposer-une-annonce)** | Ouvrez la page. Un **bandeau bleu** en haut à droite indique : *« Données Vinted prêtes »*. |
| 4 | Leboncoin | Avancez dans les écrans avec « Continuer ». **À chaque écran, les champs se remplissent seuls**, et le bandeau bleu liste ce qui a été rempli. |
| 5 | Leboncoin | **Vérifiez** chaque champ, corrigez si besoin, puis **publiez**. |

**Bon à savoir**

- 🖐️ L'extension **ne touche jamais** à un champ que vous avez déjà rempli vous-même.
- 🔁 **Annonce suivante ?** Refaites simplement l'étape 2 sur la nouvelle annonce Vinted. Les nouvelles données remplacent les anciennes.
- ⏳ Sur Leboncoin, l'extension surveille la page pendant **10 minutes**, puis s'arrête.
- 🏷️ Les annonces déjà envoyées portent une **pastille** sur leur photo, sur la page de l'article et dans les listes Vinted.

---

## 4 · Publier sur Beebs

| # | Où ? | Quoi faire |
|---|---|---|
| 1 | **[Vinted](https://www.vinted.fr)** | Ouvrez la **page de l'article**. |
| 2 | Vinted | Cliquez sur **⚡️ Exporter vers Beebs**. Un panneau s'ouvre et **[Beebs](https://www.beebs.app/fr/listing)** s'ouvre dans un nouvel onglet. |
| 3 | Beebs | Sur la page de mise en vente, l'extension remplit le **titre** (40 caractères au plus), la **description**, le **prix** (arrondi à l'euro) et les **photos**. |
| 4 | Beebs | Vérifiez, puis publiez. |

> 📱 Si Beebs vous oblige à passer par son **application mobile**, utilisez le panneau resté ouvert sur Vinted. Ses boutons **Copier** (titre, description, prix) et **Télécharger les photos** vous permettent de tout coller dans l'app.

---

## 5 · Ce que l'extension remplit toute seule

### Vue d'ensemble (Leboncoin)

| Champ | D'où vient la valeur ? |
|---|---|
| Titre, description, prix | De l'annonce Vinted |
| Photos | De l'annonce Vinted (10 au maximum) |
| **Catégorie** | **Toujours « Mode › Vêtements »** |
| **Adresse** | **Toujours « 7 Rue de Waldwisse, 69440 Mornant »** |
| **Poids du colis** | **Déduit du type de vêtement** ([voir tableau](#-poids-du-colis)) |
| **Marque** | Marque Vinted, ou 2ᵉ morceau du titre |
| **État** | État Vinted, converti vers l'option Leboncoin la plus proche |

### 📦 Poids du colis

L'extension lit **le premier mot du titre**, c'est-à-dire ce qui est avant le premier « - ». Par exemple, « **T-shirt** vert - The North Face - femme » donne « T-shirt ».

Elle choisit la tranche correspondante. Les poids comprennent l'emballage.

| Tranche choisie | Si le titre commence par… |
|---|---|
| 🧥 **De 1 kg à 2 kg** | manteau, doudoune, parka, trench, blouson, anorak, chaussure, basket, sneaker, botte, bottine, boots, mocassin, sac |
| 🧶 **De 500 g à 1 kg** | jean, sweat, hoodie, pull, veste, blazer, gilet, cardigan, polaire, jogging, survêtement, combinaison, salopette, costume |
| 👗 **De 250 g à 500 g** | chemise, polo, robe, pantalon, chino, jupe, short, bermuda, legging, maillot, pyjama, tunique |
| 👕 **De 100 g à 250 g** | t-shirt, tee, top, débardeur, blouse, chemisier, body, brassière, culotte, slip, boxer, chaussette, collant, foulard, écharpe, bonnet, casquette, ceinture, cravate |
| ❔ **Mot inconnu** | **De 500 g à 1 kg**, pour ne jamais déclarer un poids trop faible |

<details>
<summary><b>Voir des exemples</b></summary>

| Titre Vinted | Poids choisi | Pourquoi |
|---|---|---|
| T-shirt vert - The North Face - femme | De 100 g à 250 g | « t-shirt » |
| Chemise blanche - Ralph Lauren - homme | De 250 g à 500 g | « chemise » |
| Sweat-shirt gris - Nike - homme | De 500 g à 1 kg | « sweat » |
| Veste en jean - Jean Paul Gaultier | De 500 g à 1 kg | « veste » est testé avant « jean » |
| Doudoune noire - Moncler - femme | De 1 kg à 2 kg | « doudoune » |
| Truc bizarre - Marque X | De 500 g à 1 kg | mot inconnu → valeur par défaut |

</details>

### 🏷️ Marque

1. L'extension prend d'abord la marque indiquée sur la fiche Vinted.
2. À défaut, elle prend le **2ᵉ morceau du titre** (`Type - **Marque** - genre`).
3. Sur Leboncoin, elle tape la marque puis clique sur la suggestion qui correspond. Majuscules, accents et apostrophes sont ignorés : « Levis » trouve « Levi's ».

### ⭐ État

| Sur Vinted | Sur Leboncoin (option visée, puis solution de repli) |
|---|---|
| Neuf avec étiquette | Neuf avec étiquette → Neuf |
| Neuf sans étiquette | Neuf sans étiquette → Neuf avec étiquette → Très bon état |
| Très bon état | Très bon état → Bon état |
| Bon état | Bon état → Satisfaisant |
| Satisfaisant | Satisfaisant → Bon état |

### 📍 Adresse et 🗂️ catégorie

- **Adresse** : l'extension tape l'adresse, puis clique sur la suggestion « Mornant ». Sans suggestion au bout de 8 secondes, l'adresse reste tapée et vous la validez vous-même.
- **Catégorie** : « Mode › Vêtements » est cochée. « Vêtements bébé » est volontairement évité.
- Ces deux champs se remplissent **même sans passer par Vinted**, quand vous déposez une annonce Leboncoin à la main.

---

## 6 · Mettre à jour l'extension

Quand une nouvelle version est publiée sur ce dépôt :

1. **[Téléchargez le nouveau ZIP](https://github.com/maxime176/valofrip-vinted-export/archive/refs/heads/main.zip)** et décompressez-le.
2. **Remplacez** le contenu de votre dossier d'installation par les nouveaux fichiers. Gardez le **même emplacement**.
3. Allez sur `chrome://extensions` et cliquez sur la flèche **↻** de la carte de l'extension.
4. **Rechargez** les onglets Vinted, Leboncoin et Beebs déjà ouverts.

> 🔢 Le numéro de version est affiché sur la carte de l'extension. Il doit correspondre à celui du fichier [`manifest.json`](manifest.json). Le détail des versions est dans le [CHANGELOG](CHANGELOG.md).

---

## 7 · Ça ne marche pas ? (FAQ)

Cliquez sur une question pour voir la réponse.

<details>
<summary><b>❌ « Impossible de charger le fichier manifeste » à l'installation</b></summary>

Vous avez sélectionné le mauvais dossier. Il faut choisir le dossier qui contient **directement** le fichier `manifest.json`. Souvent, le ZIP crée un dossier dans un dossier : descendez d'un niveau.
</details>

<details>
<summary><b>🚫 Je ne vois pas les boutons sur Vinted</b></summary>

1. Vérifiez que vous êtes sur la **page d'un article** (adresse en `vinted.fr/items/…`), pas sur une liste.
2. Sur `chrome://extensions`, vérifiez que l'extension est **activée** (interrupteur bleu).
3. Rechargez la page Vinted avec **Cmd + R** sur Mac ou **Ctrl + R** sur Windows.
</details>

<details>
<summary><b>👯 Les boutons apparaissent en double</b></summary>

Une ancienne extension (« Vinted -> Leboncoin » ou « Vinted → Beebs ») est encore active. Désactivez-la sur `chrome://extensions`.
</details>

<details>
<summary><b>📝 Rien ne se remplit sur Leboncoin</b></summary>

1. Le bandeau bleu « Données Vinted prêtes » s'affiche-t-il ? Si non, recliquez sur **Envoyer vers Leboncoin** sur Vinted.
2. L'adresse de la page doit commencer par **[leboncoin.fr/deposer-une-annonce](https://www.leboncoin.fr/deposer-une-annonce)**.
3. Si vous venez de mettre à jour l'extension, **rechargez** l'onglet Leboncoin **et** refaites l'envoi depuis Vinted.
</details>

<details>
<summary><b>🔍 Un seul champ ne se remplit pas (marque, état, poids, adresse…)</b></summary>

Leboncoin modifie parfois son site, ce qui peut empêcher l'extension de trouver un champ. Pour voir ce qui se passe :

1. Ouvrez la **console** :
   - **Cmd + Option + J** sur Mac ;
   - **Ctrl + Maj + J** sur Windows.
2. Cherchez les lignes qui commencent par **`[vinted2leboncoin]`** :
   - **sur Vinted** : `Marque lue : … | État lu : …` montre ce que l'extension a récupéré ;
   - **sur Leboncoin** : `Marque : …`, `État : …`, `Poids du colis : …`, `Adresse sélectionnée : …` montrent ce qu'elle a choisi, ou pourquoi elle n'a rien choisi.
3. Pour faire corriger le problème : clic droit sur le champ → **Inspecter**, puis une capture d'écran.
</details>

<details>
<summary><b>🖼️ Les photos ne sont pas importées</b></summary>

Le bandeau bleu l'indique (« Photos non importées automatiquement »). Attendez que les photos soient bien affichées sur Vinted avant de cliquer sur le bouton. Sinon, ajoutez-les à la main sur Leboncoin.
</details>

<details>
<summary><b>🧹 J'utilise CCleaner ou BleachBit</b></summary>

Ces logiciels de nettoyage peuvent effacer les données de l'extension, notamment l'historique des annonces déjà envoyées. Excluez Chrome de leur nettoyage. Vous pouvez aussi faire régulièrement **Exporter en JSON** depuis la fenêtre de l'extension, en cliquant sur son icône.
</details>

---

## 8 · Modifier les règles

Toutes les règles Valofrip sont dans un seul fichier : **[`content-leboncoin.js`](content-leboncoin.js)**.

| Je veux changer… | Cherchez ce texte dans le fichier (Cmd + F) |
|---|---|
| 📍 L'adresse | `const FIXED_ADDRESS` |
| 📦 Les mots et les tranches de poids | `const WEIGHT_RULES` : ajoutez un mot **sans accent** dans la liste `words` de la bonne tranche |
| 📦 Le poids par défaut | `const DEFAULT_WEIGHT` |
| 🗂️ La catégorie | `function tryPickCategory` |
| ⭐ La correspondance des états | `function conditionKey` et `function pickCondition` |

**Pour modifier directement sur GitHub :**

1. Ouvrez [`content-leboncoin.js`](content-leboncoin.js).
2. Cliquez sur le crayon ✏️ en haut à droite du fichier.
3. Faites la modification.
4. Cliquez sur **Commit changes**.

Ensuite, faites une [mise à jour](#6--mettre-à-jour-lextension) sur chaque ordinateur.

> ⚠️ Les noms de tranches (`"De 100 g à 250 g"`…) doivent rester **exactement** ceux affichés par Leboncoin.

---

## 9 · Comment c'est construit

| Fichier | Rôle | Où il agit |
|---|---|---|
| [`manifest.json`](manifest.json) | Carte d'identité de l'extension : nom, version, sites autorisés | — |
| [`content-vinted.js`](content-vinted.js) | Bouton « Envoyer vers Leboncoin » et lecture de l'annonce (titre, prix, photos, marque, état) | vinted.fr |
| [`content-leboncoin.js`](content-leboncoin.js) | Remplissage du formulaire et règles Valofrip | leboncoin.fr |
| [`content-beebs.js`](content-beebs.js) | Bouton « Exporter vers Beebs » et remplissage sur Beebs | vinted.fr, beebs.app |
| [`content-beebs.css`](content-beebs.css) | Pastilles « déjà exporté vers Beebs » | vinted.fr |
| [`background.js`](background.js) | Coulisses : mémorise les annonces, télécharge les photos | — |
| [`popup.html`](popup.html) · [`popup.js`](popup.js) | Fenêtre qui s'ouvre quand on clique sur l'icône | — |
| [`CHANGELOG.md`](CHANGELOG.md) | Historique des versions | — |

<details>
<summary><b>Détails techniques</b></summary>

- **Manifest V3**, sans aucune bibliothèque externe.
- **Permissions** : `storage` et `unlimitedStorage` seulement. L'extension n'est active que sur `vinted.fr`, `vinted.com`, `vinted.net`, `leboncoin.fr` et `beebs.app`.
- Le dépôt Leboncoin se fait en plusieurs écrans. Plutôt que de deviner l'écran affiché, `content-leboncoin.js` **observe la page en continu** et remplit chaque champ **une seule fois**, dès qu'il apparaît.
- `content-beebs.js` est isolé dans une fonction pour ne pas entrer en conflit avec `content-vinted.js`, qui tourne sur la même page Vinted.
- Les photos sont converties en données dans le *service worker* (`background.js`) par la fonction `blobToBase64`, car `FileReader` n'y est pas disponible.
- **Pas d'icône personnalisée** pour l'instant : Chrome affiche une icône par défaut.

</details>

---

## 10 · Petit lexique

| Mot | Ce que ça veut dire |
|---|---|
| **Extension** | Un petit programme ajouté à Chrome, qui agit sur certains sites |
| **Mode développeur** | Un réglage de Chrome qui permet d'installer une extension hors du Chrome Web Store |
| **Extension non empaquetée** | Une extension installée depuis un dossier, et non depuis le Web Store |
| **ZIP** | Un fichier compressé. Double-cliquez dessus pour obtenir le dossier |
| **Console** | Une fenêtre technique de Chrome qui affiche les messages de l'extension |
| **Dépôt (repository)** | Cette page GitHub, qui contient tous les fichiers de l'extension |
| **Commit** | Une modification enregistrée dans le dépôt |

---

## 🔒 Confidentialité

- Tout se passe **dans votre navigateur**. Aucune donnée n'est envoyée à un serveur tiers.
- Les seules requêtes réseau servent à **télécharger les photos Vinted**, pour les réutiliser sur Leboncoin et Beebs.
- L'adresse de Valofrip est écrite dans le code : **gardez ce dépôt privé**.

## 🙏 Origine

Ce projet fusionne et adapte deux extensions open source de **ValentinGratz** :

- [vinted2leboncoin](https://github.com/ValentinGratz/vinted2leboncoin-)
- [vinted2beebs](https://github.com/ValentinGratz/vinted2beebs)

Les ajouts propres à Valofrip sont listés dans le [CHANGELOG](CHANGELOG.md).
