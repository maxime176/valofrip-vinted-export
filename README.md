# Valofrip — Vinted → Leboncoin + Beebs

Extension Chrome interne à **Valofrip**. Elle sert à republier sur **Leboncoin** et **Beebs** une annonce déjà en ligne sur **Vinted**, sans tout ressaisir.

- Sur Leboncoin, elle **pré-remplit le formulaire de dépôt** : titre, description, prix, photos, catégorie, adresse, poids du colis, marque et état.
- Sur Beebs, elle **prépare l'annonce** : titre, description, prix et photos.
- Elle **ne publie jamais rien toute seule**. Vous vérifiez chaque écran et vous cliquez vous-même sur « Publier ».

> Cette extension ne figure pas sur le Chrome Web Store. Elle s'installe à la main, en « mode développeur », en 2 minutes (voir [Installation](#installation)).

---

## Sommaire

1. [Ce que fait l'extension](#ce-que-fait-lextension)
2. [Installation](#installation)
3. [Mettre à jour l'extension](#mettre-à-jour-lextension)
4. [Utilisation : Vinted → Leboncoin](#utilisation--vinted--leboncoin)
5. [Utilisation : Vinted → Beebs](#utilisation--vinted--beebs)
6. [La fenêtre de l'extension](#la-fenêtre-de-lextension)
7. [Règles automatiques propres à Valofrip](#règles-automatiques-propres-à-valofrip)
8. [Modifier les règles](#modifier-les-règles)
9. [Dépannage](#dépannage)
10. [Organisation du code](#organisation-du-code)
11. [Confidentialité](#confidentialité)
12. [Origine du projet](#origine-du-projet)

---

## Ce que fait l'extension

Sur chaque fiche article Vinted (`vinted.fr/items/...`), l'extension ajoute deux boutons sous le titre :

| Bouton | Ce qui se passe |
|---|---|
| **Envoyer vers Leboncoin** | Les données de l'annonce sont lues et les photos téléchargées. Vous ouvrez ensuite *Déposer une annonce* sur Leboncoin, et chaque champ se remplit dès qu'il apparaît à l'écran. |
| **⚡️ Exporter vers Beebs** | Les données sont préparées puis Beebs s'ouvre. Sur la page de mise en vente Beebs, le titre (40 caractères au plus), la description, le prix et les photos sont injectés. |

Une pastille sur la photo indique les annonces **déjà envoyées**, sur la fiche et dans les grilles (dressing, recherche…) :

- en haut à droite pour Leboncoin ;
- en haut à gauche, en jaune, pour Beebs.

### Ce qui est rempli sur Leboncoin

| Champ Leboncoin | Source | Remarque |
|---|---|---|
| Titre | Titre Vinted | |
| Description | Description Vinted | |
| Prix | Prix Vinted | |
| Photos | Photos Vinted (10 au maximum) | Téléchargées puis injectées dans le champ d'envoi de photos |
| Catégorie | **Toujours « Mode › Vêtements »** | Règle Valofrip |
| Adresse | **Toujours « 7 Rue de Waldwisse, 69440 Mornant »** | Règle Valofrip |
| Poids du colis | **Déduit du type de vêtement** | Voir le [tableau des poids](#poids-du-colis) |
| Marque | Marque Vinted, sinon 2ᵉ partie du titre | Ex. « The North Face » dans « T-shirt vert - The North Face - femme » |
| État | État Vinted | Converti vers l'option Leboncoin la plus proche |

Un champ que vous avez **déjà rempli vous-même** n'est jamais écrasé.

---

## Installation

### Ce qu'il faut

- **Google Chrome**, ou un navigateur basé sur Chrome comme Brave ou Edge.
- Le **dossier de l'extension** sur votre ordinateur :
  - soit en téléchargeant ce dépôt : bouton vert **Code → Download ZIP**, puis décompresser le fichier ;
  - soit en le clonant : `git clone https://github.com/maxime176/valofrip-vinted-export.git`.

Rangez le dossier à un endroit où il restera. Chrome charge l'extension **directement depuis ce dossier** : si vous le supprimez ou le déplacez, l'extension cesse de fonctionner. `~/Documents/valofrip-vinted-export` est un bon choix.

### Étape 1 — Ouvrir la page des extensions et activer le mode développeur

Tapez `chrome://extensions` dans la barre d'adresse, puis activez l'interrupteur **Mode développeur** en haut à droite.

![Page chrome://extensions : activer le mode développeur](docs/images/01-page-extensions.png)

### Étape 2 — Cliquer sur « Charger l'extension non empaquetée »

Trois boutons apparaissent en haut à gauche. Cliquez sur le premier.

![Bouton Charger l'extension non empaquetée](docs/images/02-mode-developpeur.png)

### Étape 3 — Choisir le dossier de l'extension

Dans la fenêtre qui s'ouvre, allez **dans** le dossier `valofrip-vinted-export`. C'est le dossier qui contient `manifest.json`. Cliquez ensuite sur **Sélectionner**.

![Choisir le dossier valofrip-vinted-export puis Sélectionner](docs/images/03-choisir-dossier.png)

> ⚠️ Sur cette capture, le dossier ouvert est une **ancienne** extension (`vinted2leboncoin--main`). Choisissez bien **`valofrip-vinted-export`**. Si vous avez téléchargé le ZIP, le dossier décompressé s'appelle peut-être `valofrip-vinted-export-main`. Il faut sélectionner celui qui contient directement `manifest.json`, pas un dossier parent.

### Étape 4 — Vérifier

Une carte **« Valofrip — Vinted → Leboncoin + Beebs »** apparaît dans la liste, avec son interrupteur activé.

Pour l'avoir sous la main, épinglez son icône : cliquez sur la pièce de puzzle 🧩 à droite de la barre d'adresse, puis sur la punaise à côté de l'extension.

### Étape 5 — Désactiver les anciennes extensions (si vous les aviez)

Si **« Vinted -> Leboncoin »** ou **« Vinted → Beebs »** sont encore installées, **désactivez-les ou supprimez-les**. Sinon, les boutons apparaissent en double sur Vinted.

> L'historique « déjà envoyé » des anciennes extensions n'est pas repris, car chaque extension Chrome a son propre stockage. Les pastilles repartent donc de zéro.

---

## Mettre à jour l'extension

Quand le code change (nouveau `git pull` ou nouveau ZIP décompressé **au même endroit**) :

1. Ouvrez `chrome://extensions`.
2. Cliquez sur la flèche ↻ de la carte de l'extension, ou sur **Mettre à jour** en haut de la page.
3. **Rechargez les onglets** Vinted, Leboncoin et Beebs déjà ouverts. L'ancien code y tourne encore tant qu'ils ne sont pas rechargés.

La version installée est affichée sur la carte de l'extension. Elle correspond au champ `version` de `manifest.json`.

---

## Utilisation : Vinted → Leboncoin

1. **Ouvrez l'annonce sur Vinted** : la fiche de l'article, pas la grille du dressing.
2. Cliquez sur **Envoyer vers Leboncoin**, sous le titre. L'extension lit l'annonce et télécharge les photos.
3. **Ouvrez Leboncoin → Déposer une annonce** (`leboncoin.fr/deposer-une-annonce`). Un bandeau bleu en haut à droite confirme : *« Données Vinted prêtes — en attente du formulaire… »*.
4. **Avancez dans les étapes de Leboncoin.** À chaque écran, les champs se remplissent tout seuls. Le bandeau liste ce qui a été rempli.

   Écran 1, la catégorie « Mode › Vêtements » est cochée automatiquement :

   ![Leboncoin : catégorie Mode › Vêtements cochée automatiquement](docs/images/04-leboncoin-categorie.png)

   Écran livraison, le poids du colis est choisi selon le type de vêtement :

   ![Leboncoin : poids du colis choisi selon le type de vêtement](docs/images/05-leboncoin-poids.png)

5. **Vérifiez chaque champ**, corrigez si besoin, puis publiez vous-même.

Bon à savoir :

- L'extension **ne clique jamais sur « Continuer » ni sur « Publier »**.
- Les données Vinted restent en attente jusqu'à ce que le titre, la description et les photos soient remplis. Si vous abandonnez, refaites simplement « Envoyer vers Leboncoin » sur la prochaine annonce : les nouvelles données remplacent les anciennes.
- Même **sans** transfert Vinted, la catégorie et l'adresse se remplissent quand vous déposez une annonce à la main.
- L'extension surveille le formulaire pendant 10 minutes, puis s'arrête.

---

## Utilisation : Vinted → Beebs

1. Sur la fiche Vinted, cliquez sur **⚡️ Exporter vers Beebs**.
2. Un panneau s'ouvre, puis Beebs (`beebs.app/fr/listing`) dans un nouvel onglet. Le panneau propose aussi :
   - de copier le titre, la description ou le prix en un clic ;
   - de télécharger les photos, une par une ou toutes.
3. Sur la page de mise en vente Beebs, le titre (40 caractères au plus, la limite de Beebs), la description, le prix (arrondi à l'euro) et les photos sont injectés.
4. Vérifiez puis publiez.

> Beebs privilégie la mise en vente depuis son **application mobile**. Si le formulaire web n'est pas disponible, utilisez les boutons « copier » et « télécharger les photos » du panneau, puis collez dans l'app.

---

## La fenêtre de l'extension

Cliquez sur l'icône de l'extension dans la barre de Chrome.

| Élément | Rôle |
|---|---|
| Items stockés / Usage storage | Nombre d'annonces mémorisées et place occupée |
| Migrer maintenant | Reprend d'anciennes données stockées par une très vieille version (rarement utile) |
| Exporter en JSON | Télécharge une sauvegarde des annonces mémorisées |
| Vider IndexedDB | Efface les annonces mémorisées (**irréversible**) |
| Marquer manuellement comme importé | Coche à la main les annonces déjà publiées sur Leboncoin, pour afficher leur pastille |
| Ouvrir Beebs | Ouvre la page de mise en vente Beebs |

---

## Règles automatiques propres à Valofrip

### Catégorie

Toujours **Mode › Vêtements**. « Vêtements bébé » est exclu volontairement. Si la suggestion n'apparaît pas, l'extension essaie de choisir « Vêtements » dans la liste « Choisissez ».

### Adresse

Toujours **7 Rue de Waldwisse, 69440 Mornant**. L'extension tape l'adresse puis clique sur la suggestion qui contient « Mornant ». Sans suggestion au bout de 8 secondes, l'adresse reste tapée et vous la validez vous-même.

### Poids du colis

L'extension lit le **type de vêtement au début du titre**, c'est-à-dire la partie avant le premier « - ». Les accents et le pluriel sont ignorés. Les règles sont testées **de la plus lourde à la plus légère** et la première qui correspond l'emporte. Les poids incluent l'emballage.

| Tranche Leboncoin | Mots reconnus dans le titre |
|---|---|
| **De 1 kg à 2 kg** | manteau, doudoune, parka, trench, blouson, anorak, chaussure, basket, sneaker, botte, bottine, boots, mocassin, sac |
| **De 500 g à 1 kg** | jean, sweat, hoodie, pull, veste, blazer, gilet, cardigan, polaire, jogging, survêtement, combinaison, salopette, costume |
| **De 250 g à 500 g** | chemise, polo, robe, pantalon, chino, jupe, short, bermuda, legging, maillot, pyjama, tunique |
| **De 100 g à 250 g** | t-shirt, tee, top, débardeur, blouse, chemisier, body, brassière, culotte, slip, boxer, chaussette, collant, foulard, écharpe, bonnet, casquette, ceinture, cravate |
| **Type non reconnu** | **De 500 g à 1 kg**, pour ne jamais sous-déclarer |

Exemples :

| Titre Vinted | Poids choisi |
|---|---|
| T-shirt vert - The North Face - femme | De 100 g à 250 g |
| Chemise blanche - Ralph Lauren - homme | De 250 g à 500 g |
| Sweat-shirt gris - Nike - homme | De 500 g à 1 kg |
| Veste en jean - Jean Paul Gaultier | De 500 g à 1 kg (« veste » passe avant « jean ») |
| Doudoune noire - Moncler - femme | De 1 kg à 2 kg |

### Marque

Dans l'ordre, l'extension prend :

1. la marque indiquée dans la fiche Vinted ;
2. à défaut, la **2ᵉ partie du titre** (`Type - Marque - genre`).

Sur Leboncoin, elle tape la marque puis choisit la suggestion qui correspond. Les majuscules, accents et apostrophes sont ignorés : « Levis » trouve « Levi's ».

### État

| État Vinted | Option Leboncoin visée (puis repli) |
|---|---|
| Neuf avec étiquette | Neuf avec étiquette → Neuf |
| Neuf sans étiquette | Neuf sans étiquette → Neuf avec étiquette → Très bon état |
| Très bon état | Très bon état → Bon état |
| Bon état | Bon état → Satisfaisant |
| Satisfaisant | Satisfaisant → Bon état |

---

## Modifier les règles

Tout se trouve dans **`content-leboncoin.js`**. Après une modification, rechargez l'extension (voir [Mettre à jour](#mettre-à-jour-lextension)).

| Pour changer… | Cherchez dans `content-leboncoin.js` |
|---|---|
| L'adresse | `const FIXED_ADDRESS = ...` |
| Les mots → poids | `const WEIGHT_RULES = [...]` : ajoutez un mot dans la liste `words` de la bonne tranche, **sans accent** |
| Le poids par défaut | `const DEFAULT_WEIGHT = ...` |
| La catégorie | fonction `tryPickCategory()` |
| La correspondance des états | fonctions `conditionKey()` et `pickCondition()` |

Les libellés des tranches (`"De 100 g à 250 g"`…) doivent rester **identiques à ceux affichés par Leboncoin**.

---

## Dépannage

### Rien ne se remplit sur Leboncoin

1. Vérifiez que l'extension est **activée** et à la **dernière version** dans `chrome://extensions`, puis rechargez l'onglet Leboncoin.
2. Refaites **Envoyer vers Leboncoin** sur la fiche Vinted *après* avoir rechargé l'extension.
3. L'URL doit commencer par `leboncoin.fr/deposer-une-annonce`.

### Un champ précis ne se remplit pas (marque, état, poids, adresse…)

Leboncoin change régulièrement son site. Pour voir ce qui bloque :

1. Ouvrez la console : **Cmd + Option + J** sur Mac, **Ctrl + Maj + J** sur Windows.
2. Repérez les lignes qui commencent par **`[vinted2leboncoin]`** :
   - sur **Vinted** : `Marque lue : … | État lu : …` montre ce qui a été lu sur l'annonce ;
   - sur **Leboncoin** : `Marque : …`, `État : …`, `Poids du colis : …`, `Adresse sélectionnée : …` montrent ce qui a été choisi, ou pourquoi rien ne l'a été (`aucune option ne correspond`, `pas de correspondance trouvée en 8 s`).
3. Faites un clic droit sur le champ qui pose problème, choisissez **Inspecter**, et faites une capture d'écran pour corriger les sélecteurs.

### Les photos ne sont pas importées

Le bandeau l'indique (« Photos non importées automatiquement »). Téléchargez-les depuis Vinted et ajoutez-les à la main. Vérifiez aussi que l'annonce Vinted est bien chargée (photos visibles) avant de cliquer sur le bouton.

### Les boutons apparaissent en double sur Vinted

Une ancienne extension (« Vinted -> Leboncoin » ou « Vinted → Beebs ») est encore active. Désactivez-la.

### « Impossible de charger le manifeste » à l'installation

Vous avez sélectionné le mauvais dossier. Il faut celui qui contient **directement** `manifest.json`.

### ⚠️ CCleaner / BleachBit

Ces logiciels de nettoyage peuvent effacer le stockage des extensions, donc l'historique des annonces envoyées. Excluez Chrome de leur nettoyage, ou faites régulièrement **Exporter en JSON** depuis la fenêtre de l'extension.

---

## Organisation du code

```
valofrip-vinted-export/
├── manifest.json          # Déclaration de l'extension (Manifest V3)
├── background.js          # Service worker : stockage (IndexedDB), photos Leboncoin et Beebs
├── content-vinted.js      # Sur Vinted : bouton Leboncoin, lecture de l'annonce (titre, prix, photos, marque, état)
├── content-leboncoin.js   # Sur Leboncoin : pré-remplissage + règles Valofrip
├── content-beebs.js       # Sur Vinted : bouton Beebs. Sur beebs.app : remplissage
├── content-beebs.css      # Pastilles « déjà exporté vers Beebs »
├── popup.html / popup.js  # Fenêtre de l'icône
├── icons/                 # Icônes 16, 48, 128 px
└── docs/images/           # Captures d'écran du README
```

Points techniques :

- **Manifest V3.** Permissions limitées à `storage` et `unlimitedStorage`. L'extension n'agit que sur `vinted.fr`, `vinted.com`, `vinted.net`, `leboncoin.fr` et `beebs.app`.
- Le formulaire Leboncoin est un assistant en plusieurs étapes. Plutôt que de deviner l'étape en cours, `content-leboncoin.js` **observe la page en continu** et remplit chaque champ dès qu'il apparaît, **une seule fois**.
- `content-beebs.js` est enfermé dans une fonction, pour ne pas entrer en conflit avec `content-vinted.js` qui tourne sur la même page.
- Les photos sont converties en données dans le service worker. `FileReader` n'y est pas disponible, d'où la fonction `blobToBase64`.

---

## Confidentialité

- Tout se passe **dans votre navigateur**. Aucune donnée n'est envoyée à un serveur tiers.
- Les seules requêtes réseau sont le **téléchargement des photos Vinted**, nécessaire pour les réinjecter.
- L'adresse de Valofrip est écrite dans le code (`content-leboncoin.js`). Gardez ce dépôt **privé**, ou retirez l'adresse avant de le rendre public.

---

## Origine du projet

Cette extension fusionne et adapte deux projets open source de **ValentinGratz** :

- [vinted2leboncoin](https://github.com/ValentinGratz/vinted2leboncoin-) (v1.8)
- [vinted2beebs](https://github.com/ValentinGratz/vinted2beebs) (v3.3)

Ajouts Valofrip :

- catégorie, adresse, poids du colis, marque et état automatiques sur Leboncoin ;
- fusion des deux extensions en une seule ;
- correction de la récupération des photos Beebs dans le service worker.
