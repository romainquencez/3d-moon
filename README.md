# 🌕 3d-moon

Une Lune interactive en 3D pour explorer **27 sites d’alunissage**, de 1966 à 2025. Chaque site est marqué d’un drapeau : cliquez dessus pour découvrir la mission.

<img width="1511" height="752" alt="Capture d’écran 2026-12-26 à 17 49 24" src="https://github.com/user-attachments/assets/a1884e5a-f6f8-4f14-9e88-d15a4579e01d" />

## Fonctionnalités

- Lune texturée avec relief (cartes de déplacement et de bosselage)
- Drapeaux plantés perpendiculairement à la surface, aux coordonnées de chaque site
- Fiche de mission : date, agence, lieu, coordonnées, équipage (missions habitées), résumé et lien Wikipédia
- Halo pulsant autour du drapeau sélectionné
- Terre et Soleil à l’échelle de la Lune (tailles et distances), reflet d’objectif et fond étoilé
- Rotation automatique jusqu’à la première interaction

## Commandes

| Action | Effet |
| --- | --- |
| Glisser (clic gauche) | Tourner autour de la Lune |
| Molette | Zoomer |
| Glisser (clic droit) | Déplacer la vue |
| Clic sur un drapeau | Afficher la fiche de la mission |
| Clic ailleurs sur la scène | Fermer la fiche |

## Missions représentées

| Pays | Missions | Sites |
| --- | --- | --- |
| États-Unis | Apollo, Surveyor, IM-1, IM-2, Blue Ghost 1 | 14 |
| URSS | Luna | 7 |
| Chine | Chang’e 3 à 6 | 4 |
| Inde | Chandrayaan-3 | 1 |
| Japon | SLIM | 1 |

## Stack technique

[Vue 3](https://vuejs.org/), [Three.js](https://threejs.org/), TypeScript et [Vite](https://vite.dev/).

## Installation

Prérequis : Node.js `^22.18.0` ou `>=24.12.0`.

```sh
git clone https://github.com/romainquencez/3d-moon.git
cd 3d-moon
npm install
npm run dev
```

| Script | Rôle |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm run build` | Vérification des types et build de production |
| `npm run preview` | Prévisualisation du build |
| `npm run type-check` | Vérification des types seule |

## Structure du projet

```
public/          textures et drapeaux
src/
├── App.vue        scène, interactions et fiche de mission
├── constants.ts   liste des sites d’alunissage
├── interfaces.ts  type LandingSite
└── functions/     Lune, Terre, Soleil, étoiles, drapeaux, halo…
```

## Ajouter un site

1. Ajoutez une entrée à `LANDING_SITES` dans `src/constants.ts`, en suivant l’interface `LandingSite`.
2. Pour un nouveau pays, placez son drapeau au format PNG dans `public/`. Le champ `flag` correspond au nom du fichier, sans l’extension.

## Crédits

Relief lunaire : [CGI Moon Kit](https://svs.gsfc.nasa.gov/4720), NASA’s Scientific Visualization Studio.
