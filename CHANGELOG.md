# Historique des versions

## 2.0.1 — 9 décembre 2026
- Retrait des icônes personnalisées : Chrome affiche son icône par défaut, et l'extension se charge sans fichier image.
- README réécrit pas à pas (installation, utilisation, FAQ, lexique).

## 2.0.0 — 8 décembre 2026
- **Fusion** de « Vinted → Leboncoin » et « Vinted → Beebs » en une seule extension.
- Beebs : récupération des photos corrigée dans le *service worker* (`FileReader` remplacé par `blobToBase64`).

## Ajouts Valofrip sur la partie Leboncoin (v1.8.1 → 1.8.4)
- **Catégorie** « Mode › Vêtements » cochée automatiquement.
- **Adresse** 7 Rue de Waldwisse, 69440 Mornant tapée puis validée.
- **Poids du colis** choisi selon le type de vêtement lu dans le titre.
- **Marque** et **état** lus sur Vinted, puis reportés sur Leboncoin.

## Avant
Versions d'origine de [vinted2leboncoin](https://github.com/ValentinGratz/vinted2leboncoin-) (v1.8.0) et [vinted2beebs](https://github.com/ValentinGratz/vinted2beebs) (v3.3.0), par ValentinGratz.
