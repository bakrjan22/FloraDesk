Voici une répartition réaliste, un peu plus protectrice que le découpage du brief : le risque principal est de finir la météo et le tri en retard et de bâcler les tests.

Lundi (J1) : fondations (Sprint 1)

Matin : dépôt GitHub, tableau de suivi avec les 8 US, premier commit. La structure est déjà prête, donc ça doit aller vite.
Après-midi : HTML sémantique complet, CSS, responsive 375/768/1440 et accessibilité du formulaire. Ne t'éternise pas sur le design, il sera retouché le jour 5.

Mardi (J2) : affichage et ajout

Chargement de plants.json, rendu des cartes, KPIs (reduce/filter), badge « Stock critique ».
Formulaire d'ajout avec validation Regex en temps réel. C'est la partie la plus longue, commence-la le matin.

Mercredi (J3) : modification et suppression

Modification (pré-remplissage, mise à jour du state et du DOM), suppression avec confirmation.
Fais le localStorage dès maintenant : c'est une ligne de sauvegarde à chaque changement du state. C'est plus facile de l'intégrer ici qu'à la fin.
Termine la journée en testant le scénario CRUD (Menthe Verte, stock à 4, suppression). 

Jeudi (J4) : API météo, recherche, filtre, tri

Matin : géocoding puis météo Open-Meteo, loader, conseil d'entretien, erreur réseau et ville introuvable.
Après-midi : recherche, filtre catégorie, tri, empty state. Une seule fonction qui enchaîne filtre puis tri, sans muter le state.

Vendredi (J5) : tests, finitions, livraison

Matin : scénario de test complet (mode Offline compris), responsive, navigation clavier.
Début d'après-midi : README avec captures d'écran, déploiement GitHub Pages, tableau de suivi à jour.
Rendu sur Simplonline avant 18h plutôt qu'à 23h59, pour garder de la marge en cas de souci.

Conseils transverses

Commits : 3 à 5 par jour, petits et conventionnels. L'historique est noté, donc ne fais pas un gros commit le vendredi.
Tableau de suivi : mets-le à jour chaque soir, 5 minutes suffisent.
Priorité : si tu prends du retard, coupe les bonus (déploiement et localStorage en dernier), pas les fonctionnalités obligatoires.
Week-end : prépare la soutenance du lundi 07/12 (démo de 10 min et explication de ton code). Sois capable de justifier tes choix, par exemple pourquoi tu as séparé state.js, api.js et ui.js.