# Qualité

## Objectif

L'objectif de ce projet est de développer un portfolio professionnel moderne, responsive et facile à utiliser, mettant en valeur mes compétences, mes réalisations et mes coordonnées professionnelles.

## Qualité du code

* Structure HTML5 claire et conforme aux bonnes pratiques.
* Feuilles de style CSS organisées et commentées.
* Utilisation de noms de classes explicites et cohérents.
* Code indenté et facilement maintenable.
* Séparation du contenu (HTML) et de la présentation (CSS).

## Expérience utilisateur (UX)

* Navigation simple et intuitive.
* Interface claire et épurée.
* Temps de chargement optimisé.
* Informations faciles à retrouver.
* Parcours utilisateur fluide entre les différentes pages.

## Design (UI)

* Palette de couleurs cohérente.
* Mise en page moderne.
* Utilisation d'espaces pour améliorer la lisibilité.
* Boutons et cartes interactifs avec des effets de survol.
* Présentation professionnelle adaptée à un portfolio de développeur.

## Responsive Design

Le site est entièrement responsive et s'adapte aux différents types d'écrans :

* Ordinateurs
* Tablettes
* Smartphones

L'affichage est optimisé grâce à l'utilisation de Flexbox, CSS Grid et de Media Queries.

## Accessibilité

Le portfolio respecte plusieurs principes d'accessibilité :

* Hiérarchie correcte des titres (H1, H2, H3).
* Contraste suffisant entre le texte et l'arrière-plan.
* Images accompagnées d'attributs *alt* descriptifs.
* Boutons et liens facilement identifiables.
* Navigation claire et compréhensible.

## Performance

Pour garantir de bonnes performances :

* Images optimisées.
* CSS centralisé dans un seul fichier.
* Structure légère limitant le temps de chargement.
* Utilisation de composants simples et efficaces.

## Compatibilité

Le portfolio est compatible avec les principaux navigateurs modernes :

* Google Chrome
* Mozilla Firefox
* Microsoft Edge
* Opera

## Maintenance

L'architecture du projet facilite les évolutions futures. De nouvelles pages, fonctionnalités ou réalisations pourront être ajoutées sans modifier l'organisation générale du site.

## Conclusion

Le portfolio a été conçu selon les bonnes pratiques du développement web afin d'offrir une interface moderne, responsive, accessible et facilement maintenable. Il constitue une vitrine professionnelle mettant en valeur mes compétences, mes projets et mon parcours dans le domaine du développement web.

Qualité

## Introduction

Ce document présente l’analyse qualité réalisée sur le portfolio professionnel. Il décrit les problèmes identifiés lors du développement, les actions correctives appliquées ainsi que les résultats obtenus après amélioration.

---

# 1) Accessibilité

## Problème détecté

Lors de la première version du portfolio, certains éléments pouvaient limiter l'accessibilité et le confort d'utilisation :

* Le contenu de certaines pages était trop proche du header fixe.
* Certaines images ne possédaient pas de texte alternatif.
* La hiérarchie des titres n'était pas toujours respectée.
* L'affichage sur les petits écrans nécessitait des ajustements.

## Actions correctives

Les améliorations suivantes ont été réalisées :

* Ajout d'un espacement entre le header et le contenu des pages.
* Ajout des attributs `alt` sur les images.
* Organisation correcte des titres HTML (`h1`, `h2`, `h3`).
* Mise en place d'un design responsive avec Flexbox, CSS Grid et Media Queries.
* Amélioration de la lisibilité grâce à une meilleure gestion des contrastes et des tailles de texte.

## Résultat final

Le portfolio est plus accessible et offre une meilleure expérience utilisateur sur différents supports (ordinateur, tablette et smartphone). La navigation est plus claire et les contenus sont plus faciles à consulter.

---

# 2) Performance

## Problème détecté

Plusieurs points pouvaient réduire les performances du site :

* Présence de code répétitif dans certaines pages.
* Images non optimisées pouvant augmenter le temps de chargement.
* Organisation du projet manquant parfois de structure.

## Actions correctives

Les corrections apportées sont :

* Centralisation des styles dans un fichier CSS unique.
* Organisation des fichiers du projet avec des dossiers dédiés (CSS, images).
* Optimisation des images utilisées dans les différentes sections.
* Suppression des éléments inutiles dans le code.

## Résultat final

Le site est plus léger, plus rapide à charger et plus facile à maintenir. La structure du projet permet également d'ajouter de nouvelles fonctionnalités plus facilement.

---

# 3) Corrections / Robustesse

## Problème détecté

Pendant le développement, plusieurs erreurs de structure et d'organisation ont été identifiées :

* Mauvaise organisation de certaines balises HTML.
* Certaines pages n'étaient pas totalement cohérentes entre elles.
* La page des projets manquait initialement de mise en valeur.
* L'adaptation mobile n'était pas complète.

## Actions correctives

Les corrections effectuées sont :

* Respect de la structure standard HTML5 avec séparation correcte du `head` et du `body`.
* Harmonisation de la navigation et du footer sur toutes les pages.
* Refonte de la page projets avec des cartes contenant :

  * une image ;
  * une description ;
  * les technologies utilisées ;
  * des boutons d'accès.
* Ajout des règles CSS responsive pour différents formats d'écran.
* Vérification du fonctionnement des liens entre les pages.

## Résultat final

Le portfolio final est fonctionnel, cohérent et robuste. Il respecte les bonnes pratiques du développement web et présente une interface professionnelle, responsive et facilement évolutive.

---

# Conclusion

Les différentes corrections réalisées ont permis d'améliorer la qualité globale du portfolio. Le projet final présente une meilleure accessibilité, de meilleures performances et une structure plus propre facilitant sa maintenance et son évolution future.
