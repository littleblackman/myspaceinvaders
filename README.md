# My Space Invaders

Un petit jeu de tir en JavaScript, sans bibliothèque ni framework, construit étape par étape.

**C'est un support de cours de 2018, remis à jour en décembre 2026.** Les étapes 01 à 06 sont les branches d'origine, conservées telles quelles. Les étapes 07 à 10 corrigent le jeu, le rendent autonome et le terminent.

**[Jouer en ligne](https://littleblackman.github.io/myspaceinvaders/)**

![Le jeu : un vaisseau tire sur des ennemis au-dessus d'un décor enneigé](assets/image/preview.jpg)

## Jouer

Le plus simple est de [jouer en ligne](https://littleblackman.github.io/myspaceinvaders/), avec un clavier. Pour récupérer le code :

```bash
git clone https://github.com/littleblackman/myspaceinvaders.git
```

Ouvrez ensuite `index.html` dans un navigateur. Il n'y a rien à installer et aucun serveur à lancer.

| Touche | Action |
|---|---|
| `←` `→` | se déplacer |
| `Espace` | tirer (3 tirs à l'écran au maximum) |
| `Entrée` | rejouer après un Game Over |

Vous avez 3 vies. Chaque ennemi détruit rapporte 5 points, et tous les 50 points le niveau augmente : les ennemis sont plus rapides et plus nombreux.

## Suivre le cours

Chaque étape est une branche, qui part de la précédente :

| Branche | Année | Étape |
|---|---|---|
| `01_config_game` | 2018 | Préparer le canvas et afficher le vaisseau |
| `02_factorize_game` | 2018 | Réorganiser le code |
| `03_create_extend_class_add_ennemy` | 2018 | Créer la classe `Ship`, en hériter, ajouter des ennemis |
| `04_collision` | 2018 | Détecter les collisions |
| `05_optimise_gameplay` | 2018 | Gérer le score, les vies et le Game Over |
| `06_background_animation` | 2018 | Préparer le décor (étape restée inachevée) |
| `07_standalone_game` | 2026 | Retirer le PHP : le jeu devient une simple page web |
| `08_fix_gameplay` | 2026 | Corriger la vitesse, les tirs et la fin de partie, pouvoir rejouer |
| `09_levels` | 2026 | Ajouter des niveaux |
| `10_scrolling_background` | 2026 | Faire défiler le décor |

Pour se placer sur une étape, puis voir ce qui change avec la suivante :

```bash
git switch 08_fix_gameplay
git diff 08_fix_gameplay origin/09_levels
```

Les étapes 01 à 06 ont besoin d'un serveur PHP, et leurs images pointent vers une adresse locale de l'époque (`http://elearning/…`) : elles se lisent, mais ne fonctionnent pas telles quelles. À partir de l'étape 07, il suffit d'ouvrir `index.html`.

## Ce qu'on y apprend

- **Les classes et l'héritage** : `Leader` et `Ennemy` héritent de `Ship`.
- **La boucle de jeu** : `requestAnimationFrame`, avec une mise à jour puis un dessin à chaque image.
- **Le temps écoulé** : les vitesses sont en pixels par seconde, donc le jeu va à la même allure sur un écran 60 Hz ou 144 Hz.
- **Les collisions** : un point est-il dans un rectangle ?
- **Le clavier** : gérer plusieurs touches enfoncées à la fois.

## Organisation du code

| Fichier | Rôle |
|---|---|
| `index.html` | La page et le canvas |
| `assets/js/main.js` | Boucle de jeu et clavier |
| `assets/js/game.js` | Score, vies, niveaux, collisions |
| `assets/js/ship.js` | Base commune aux vaisseaux |
| `assets/js/leader.js` | Le joueur et ses tirs |
| `assets/js/ennemy.js` | Les ennemis |
| `assets/js/background.js` | Le décor qui défile |

## Pour aller plus loin

Quelques idées d'exercices : faire tirer les ennemis, ajouter des sons, garder le meilleur score avec `localStorage`, ou jouer au doigt sur mobile.

## Crédits

Chasseur TIE : [Star Wars Tie Fighter Drawing](http://getdrawings.com/star-wars-tie-fighter-drawing), licence [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.fr) (pas d'usage commercial), redimensionné.
