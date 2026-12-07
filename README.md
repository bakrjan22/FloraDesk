# 🌿 FloraDesk — Gestion de pépinière et météo agricole

FloraDesk est une application web front-end, 100 % JavaScript Vanilla, qui permet de gérer l'inventaire d'une pépinière (plantes ornementales, aromatiques et fruitières) et de consulter la météo de la ferme pour adapter l'entretien et l'arrosage.

Projet réalisé dans le cadre de la soutenance croisée YouCode 2026-2027.

---

## 📋 Contexte

La pépinière FloraDesk suivait son stock sur papier. Résultat : des erreurs de comptage, des ruptures de stock imprévues et un arrosage difficile à anticiper selon la météo.

FloraDesk digitalise cette gestion. L'équipe peut :

- consulter l'inventaire chargé depuis un fichier JSON ;
- ajouter, modifier et supprimer des plantes, avec une alerte en cas de stock critique ;
- suivre les indicateurs clés du stock ;
- retrouver rapidement une plante grâce à la recherche, au filtre et au tri ;
- consulter la météo en temps réel d'une ville et recevoir un conseil d'entretien.

---

## ✨ Fonctionnalités

### 📊 Tableau de bord (KPIs)

- Nombre total de références en stock
- Quantité totale d'unités
- Valeur financière de l'inventaire (en DH)
- Mise à jour automatique après chaque ajout, modification ou suppression

### 🪴 Gestion de l'inventaire (CRUD)

- Chargement initial des plantes depuis `data/plants.json` avec `fetch` et `async/await`
- Affichage en grille responsive de cartes, sans rechargement de page
- **Ajout** via une modale `<dialog>` avec génération d'un identifiant unique
- **Modification** avec pré-remplissage du formulaire
- **Suppression** après confirmation
- Badge **« Stock critique »** quand la quantité est inférieure ou égale à 5

### ✅ Validation du formulaire

- Validation **en temps réel** pendant la saisie et à la soumission
- Champs vérifiés : nom, nom scientifique, catégorie, exposition, quantité (entier positif), prix (supérieur à 0), URL d'image (optionnelle)
- Messages d'erreur affichés sous chaque champ, avec `aria-invalid` pour l'accessibilité

### 🔍 Recherche, filtre et tri

- Recherche dynamique par **nom commun ou nom scientifique**
- Filtre par **catégorie** : Aromatique, Plante d'intérieur, Arbre fruitier, Succulente, Plante ornementale
- Tri par **nom** (A-Z / Z-A), **prix** (croissant / décroissant) et **quantité** (croissante / décroissante)
- Recherche, filtre et tri se combinent
- **Empty state** quand l'inventaire est vide ou qu'aucun résultat ne correspond

### 🌦️ Météo de la ferme

- Recherche d'une ville (Rabat, Casablanca, Agadir, Marrakech, Berkane…)
- Conversion de la ville en coordonnées avec l'API **Open-Meteo Geocoding**
- Affichage de la température, du vent et des précipitations avec l'API **Open-Meteo Forecast**
- Icône selon le code météo (WMO)
- **Conseil d'entretien** adapté : pluie → réduire l'arrosage, forte chaleur → surveiller l'hydratation, vent fort → protéger les jeunes plants
- Gestion des états : **loader** pendant le chargement, **message d'erreur** en cas de ville introuvable ou de problème réseau

---

## 🛠️ Technologies utilisées

| Technologie | Utilisation |
|---|---|
| **HTML5** | Structure sémantique (`header`, `nav`, `main`, `section`, `article`), modales `<dialog>`, formulaires accessibles |
| **CSS3** | Mise en page avec Flexbox et CSS Grid, responsive (375px, 768px, 1440px) |
| **JavaScript ES6+ (Vanilla)** | Modules ES (`import` / `export`), manipulation du DOM, méthodes `map`, `filter`, `reduce`, `find`, `findIndex`, `sort` |
| **Fetch API + async/await** | Chargement du JSON local et appels aux API météo |
| **Regex** | Validation des champs du formulaire |
| **Open-Meteo Geocoding API** | Conversion d'un nom de ville en latitude/longitude (sans clé API) |
| **Open-Meteo Forecast API** | Météo actuelle à partir des coordonnées (sans clé API) |
| **Font Awesome** | Icônes des boutons Modifier et Supprimer |
| **Google Fonts** | Typographie (Inter, Bricolage Grotesque…) |
| **Git / GitHub** | Versioning avec des commits conventionnels |
| **Jira / GitHub Projects** | Suivi Agile des user stories |

Aucun framework JavaScript n'est utilisé.

---

## 📁 Structure du projet

```
FloraDesk/
├── index.html              # Tableau de bord + inventaire
├── meteo.html              # Page météo
├── css/
│   ├── style.css           # Styles principaux
│   └── responcive.css      # Media queries
├── js/
│   ├── main.js             # Point d'entrée de index.html
│   ├── meteo.js            # Point d'entrée de meteo.html
│   ├── api.js              # Appels aux API Open-Meteo
│   ├── state.js            # État de l'application
│   ├── ui.js               # Rendu DOM (cartes, KPIs, dialogs)
│   ├── manipulation.js     # Logique CRUD + filtrage et tri
│   └── validation.js       # Règles de validation du formulaire
├── data/
│   └── plants.json         # Données initiales des plantes
└── assets/
    └── img/                # Images (dont nopic.png par défaut)
```

### Architecture

Le code sépare clairement les responsabilités :

- **Données** (`state.js`) : le tableau `plants` et l'état de l'interface
- **Logique** (`manipulation.js`, `validation.js`) : CRUD, filtrage, tri et règles de validation
- **API** (`api.js`) : uniquement des `fetch`, sans aucun accès au DOM, donc réutilisable sur les deux pages
- **Rendu** (`ui.js`, `meteo.js`) : création des éléments et affichage

Chaque page HTML charge son propre point d'entrée (`main.js` ou `meteo.js`) pour n'exécuter que le code dont elle a besoin.

---

## 🚀 Lancer le projet

Le projet utilise des **modules ES** et charge un fichier JSON avec `fetch`. Il doit donc être ouvert **via un serveur local**. Un double-clic sur `index.html` (protocole `file://`) bloque le chargement.

1. Cloner le dépôt :

```bash
git clone https://github.com/bakrjan22/FloraDesk
cd FloraDesk
```

3. Ouvrir avec Live Sever.


2. Ouvrir `http://localhost:5500` (ou l'adresse indiquée) dans le navigateur.

Une connexion internet est nécessaire pour la page météo.

---

## 🌦️ API utilisées

**Géocodage** : nom de ville → coordonnées

```
https://geocoding-api.open-meteo.com/v1/search?name=Agadir&count=1&language=fr&countryCode=MA
```

**Météo actuelle** : coordonnées → météo

```
https://api.open-meteo.com/v1/forecast?latitude=30.42&longitude=-9.59&current=temperature_2m,precipitation,wind_speed_10m,weather_code&timezone=auto
```

| Variable | Signification |
|---|---|
| `temperature_2m` | Température à 2 m du sol (°C) |
| `precipitation` | Précipitations (mm) |
| `wind_speed_10m` | Vitesse du vent à 10 m du sol (km/h) |
| `weather_code` | Code météo WMO (0 = dégagé, 61-65 = pluie, 95 = orage…) |

---

## 📸 Captures d'écran

### Tableau de bord

![Tableau de bord](https://i.postimg.cc/9M1wtX0y/Screenshot-2026-12-07-100218.png)

### Formulaire d'ajout

![Formulaire](https://i.postimg.cc/65XFG9Rz/Screenshot-2026-12-07-095646.png)

### Météo

![Météo](https://i.postimg.cc/jSV2fnc9/Screenshot-2026-12-07-100444.png)

### Version mobile

![Mobile](https://i.postimg.cc/XvYrNSQ7/mobile.png)

---

## 📌 User stories

| ID | Description |
|---|---|
| US-01 | Interface claire, responsive et accessible sur mobile comme sur PC |
| US-02 | Visualiser les plantes du JSON et en ajouter via un formulaire validé |
| US-03 | Modifier une plante existante |
| US-04 | Supprimer une plante avec confirmation |
| US-05 | Tableau de bord récapitulatif et badges « Stock critique » |
| US-06 | Consulter la météo de la ville de la pépinière |
| US-07 | Rechercher, filtrer par catégorie et trier |
| US-08 | Message clair si la liste est vide ou si l'API météo échoue |

Suivi du projet : [Tableau Jira / GitHub Projects](https://i.postimg.cc/65XFG9Rz/Screenshot-2026-12-07-095646.png)

---

## Test

![Github Pages](https://bakrjan22.github.io/FloraDesk/))

## 👤 Auteur

**Mohamed Baker Jannane** — Apprenant·e YouCode, promotion 2026-2027

GitHub : [@bakrjan22](https://github.com/bakrjan22)
