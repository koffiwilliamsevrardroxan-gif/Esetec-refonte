# Projet : refonte du site ESETEC (https://educ.esetec.ci)

## Contexte
- Travail scolaire : améliorer un site existant pour en faire une version optimale.
- Site actuel : Laravel + Bootstrap. Code source pas encore disponible.
- Le site a une protection anti-robot : les captures de l'ancien site sont faites à la main par l'utilisateur.
- Répondre en français. Économiser les tokens : messages courts, peu d'images.

## Pages du site actuel
accueil, apropos, services, produits, organisations, mediatheques, contacts, formulairereg, reclamations

## Menu actuel
Accueil · Présentation · Nos formations (BTS, Classes prépas, Licence pro, Ingénieurs-Masters, Concours, Cours à distance) · Médias sociaux · Nous contacter
Liens mis en avant : Candidature Prépas, Résultats jurys Prépas 2026, Pré-inscription
Contact : esetec@esetec.ci · (+225) 07 07 037 004 – 07 57 962 890

## Dossiers
- captures/avant/ : captures de l'ancien site
- captures/apres/ : captures de la nouvelle version
- outils/captures.js : captures de l’ancien site (bloqué par l’anti-robot) ; outils/apercu.js : captures + vidéo de docs/index.html

## Décisions prises
- Nouvelle version = HTML/CSS statique dans docs/ (index.html, CSS dans <style>, images optimisées dans docs/images/).
- Couleurs : l'utilisateur a REFUSÉ rose/violet, marine, et fond sombre (Nuit & Or). Version actuelle = THÈME CLAIR (fond blanc, bloc « THÈME CLAIR » en fin de <style>) : couleur principale via --primaire/--primaire-2/--primaire-fonce (bleu royal #0F3D91 par défaut ; variantes proposées : vert émeraude #065F46, rouge ESETEC #B3121A) + touches d'or #C9971C. Titres Playfair Display + Inter. Aucun framework.
- Accueil terminé : bandeau rentrée, en-tête sticky + bouton Pré-inscription, héros photo campus, 3 accès rapides, 6 formations, Pourquoi ESETEC, partenaires, appel à l'action, pied de page. + section Hébergement (vraies infos de /apropos : chambres double 650 000 et à dix 350 000 FCFA/an + 50 000 caution, 7 bâtiments dortoirs, restaurant, infirmerie, conciergerie, maison des hôtes, piscine, foot, gymnase).
- Pas de chiffres inventés : n'ajouter des statistiques que si l'utilisateur les fournit.
- Photo héros de l'ancien site : 3,4 Mo → 469 Ko (point à citer dans le rapport).
- Animations (JS vanilla) : diaporama héros avec zoom, titre mot par mot, machine à écrire des formations, étoile du logo qui tourne, apparition au défilement, frise du parcours qui se dessine, logos partenaires qui défilent. Respecte prefers-reduced-motion.
- outils/apercu.js : captures + vidéo des animations de docs/index.html
- Effets premium : cartes en verre (projecteur doré qui suit la souris + reflet au survol), texte doré scintillant, poussière d'or, halos, cascade (classe .cascade sur le parent = enfants décalés).
- Anciennes versions gardées dans versions/.
- Menu animé en cascade (logo + liens + sous-menu ; menu mobile aussi).
- Couleur VALIDÉE : bleu royal (--primaire #0F3D91). Cadres stylisés (bloc « CADRES STYLISÉS » en fin de <style>) : médaillons bleus à anneau doré, cartes formations avec bandeau + pied, étapes du parcours en cartes à médaillon, cartes tarifaires des chambres, photos à coins dorés.
- versions/accueil-v4-clair-bleu.html = avant les cadres stylisés.
