# Anglais technique DWWM | Entraînement aux épreuves chronométrées

## 📋 Description

Application web interactive d'entraînement au **questionnaire professionnel d'anglais technique** 
pour la formation **Développeur Web & Web Mobile (DWWM)** proposée par **MODE 83**, 
centre de formation au numérique basé à Draguignan (Var, 83).

Cet outil permet aux apprenants de s'entraîner dans les conditions réelles de l'examen avec un timer de 30 minutes, 
des documents techniques en anglais et des questions variées.

## 🎯 Objectifs pédagogiques

- Préparer les apprenants à l'épreuve d'anglais technique DWWM
- Familiariser avec le vocabulaire technique du développement web
- Entraîner à la lecture et compréhension de documentation en anglais
- Simuler les conditions réelles de l'examen (30 minutes, sans internet)
- Fournir des explications détaillées pour chaque réponse

## 📚 Contexte de formation

- **Volume horaire** : 70 heures de formation
- **Niveau visé** : B1 CECRL (Cadre Européen Commun de Référence pour les Langues)
- **Certification** : Conforme au référentiel RNCP n°37674
- **Organisme** : MODE 83 - Centre de formation depuis 1996

## 🛠️ Technologies utilisées

### Frontend
- **HTML5** - Structure sémantique
- **CSS3** - Styles avancés avec variables CSS et glassmorphism
- **Bootstrap 5.3.0** - Framework responsive
- **Bootstrap Icons 1.11.0** - Iconographie
- **JavaScript Vanilla** - Timer, interactions et gestion des réponses

### Typographies
- **Outfit** - Police principale moderne (Google Fonts)
- **JetBrains Mono** - Police monospace pour le code technique
- **Source Serif 4** - Police serif pour les documents techniques

## ✨ Fonctionnalités principales

### Timer chronométré
- ⏱️ **Compte à rebours de 30 minutes** - Simulation réelle de l'examen
- 🟡 **Alerte jaune** - Les 5 dernières minutes (temps critique)
- 🔴 **Alerte rouge** - La dernière minute (urgence)
- ⏯️ **Contrôles** : Démarrer, Pause, Réinitialiser
- 🔔 **Notification** - Alerte sonore à la fin du temps

### Système d'épreuves
- 📝 **5 épreuves complètes** au format examen officiel
- 📄 **Documentation technique** en anglais pour chaque épreuve
- ✅ **2 questions fermées** (QCM en français)
- ✏️ **2 questions ouvertes** (réponses attendues en anglais)
- 💡 **Explications détaillées** pour chaque bonne et mauvaise réponse
- 🎯 **Feedback visuel** - Indication des bonnes/mauvaises réponses

### Interface utilisateur
- 🎨 **Design moderne** avec thème sombre purple/pink
- ✨ **Glassmorphism** - Effets de verre translucides
- 📱 **Responsive design** - Adapté mobile, tablette et desktop
- 🌊 **Animations fluides** - Transitions et effets au scroll
- 📊 **Barre de progression** de défilement
- ⬆️ **Bouton retour en haut** de page

## 📁 Structure du projet

```
anglais-technique-dwwm/
│
├── index.html              # Page principale de l'application
├── README.md               # Documentation du projet
├── sitemap.xml             # Plan du site pour SEO
├── robots.txt              # Instructions pour les robots
│
└── css/
    └── styles.css          # Styles CSS personnalisés (optionnel)
```

## 📖 Contenu des épreuves

### Épreuve 1 : REST API
- Documentation sur les APIs RESTful
- Principes REST (Stateless, Resource-based)
- Méthodes HTTP (GET, POST, PUT, DELETE)
- Codes de statut HTTP
- Authentification (JWT, OAuth 2.0)

### Épreuve 2 : MySQL
- Introduction aux bases de données relationnelles
- Syntaxe SQL de base
- Requêtes SELECT, INSERT, UPDATE, DELETE
- Jointures et relations
- Transactions et intégrité des données

### Épreuve 3 : Git
- Système de contrôle de version
- Commandes Git essentielles
- Branches et merges
- Gestion des conflits
- Bonnes pratiques de versioning

### Épreuve 4 : JavaScript
- Concepts fondamentaux du langage
- Manipulation du DOM
- Programmation asynchrone
- Promesses et async/await
- Event handling

### Épreuve 5 : Security
- Sécurité des applications web
- Vulnérabilités courantes (XSS, SQL Injection)
- HTTPS et chiffrement
- Authentification et autorisation
- Bonnes pratiques de sécurité

## 📚 Section Vocabulaire

La page inclut un **glossaire complet** du vocabulaire technique anglais-français organisé par thématiques :

### 🔧 Développement général
- Backend, Frontend, Framework
- API, Database, Server
- Deploy, Debug, Refactor
- etc.

### 🗄️ Bases de données
- Query, Table, Index
- Primary key, Foreign key
- Transaction, Normalization
- etc.

### 🌐 Web & Réseaux
- HTTP, HTTPS, DNS
- Request, Response, Cookie
- Bandwidth, Latency
- etc.

### 🔐 Sécurité
- Encryption, Authentication
- Vulnerability, Firewall
- SSL/TLS, Token
- etc.

## 🚀 Installation & Utilisation

### Installation simple

1. **Télécharger** les fichiers du projet
2. **Ouvrir** le fichier `index.html` dans un navigateur moderne
3. Aucune installation ni compilation requise !

### Pour un environnement de développement

```bash
# Cloner le dépôt
git clone [url-du-repo]

# Naviguer dans le dossier
cd anglais-technique-dwwm

# Ouvrir avec un serveur local (optionnel)
# Exemple avec Python 3
python -m http.server 8000

# Ou avec PHP
php -S localhost:8000

# Ou avec Node.js
npx http-server
```

Puis ouvrir : `http://localhost:8000`

## 📝 Guide d'utilisation

### Pour les apprenants

1. **Démarrer une épreuve**
   - Cliquer sur l'un des 5 onglets d'épreuve
   - Lire attentivement la documentation technique en anglais

2. **Lancer le timer**
   - Cliquer sur le bouton ▶️ Play pour démarrer le chronomètre
   - Vous avez 30 minutes pour répondre aux 4 questions

3. **Répondre aux questions**
   - **Questions fermées** : Sélectionner une réponse parmi les choix proposés
   - **Questions ouvertes** : Saisir votre réponse dans la zone de texte

4. **Vérifier vos réponses**
   - Cliquer sur "Vérifier ma réponse" pour voir les explications
   - Lire les corrections détaillées
   - Cliquer sur "Fermer" pour masquer l'explication

5. **Consulter le vocabulaire**
   - Accéder à la section "Vocabulaire" via le menu
   - Réviser les termes techniques organisés par catégories

### Pour les formateurs

- **Personnalisation** : Modifier les questions et documents dans le code HTML
- **Ajout d'épreuves** : Dupliquer la structure d'une épreuve existante
- **Adaptation du timer** : Modifier la durée dans le JavaScript (ligne 2443)

## 🎨 Personnalisation

### Variables CSS

Les couleurs principales sont définies dans `:root` (lignes 44-61) :

```css
:root {
    --primary-dark: #1a0a2e;        /* Fond principal sombre */
    --primary-purple: #2d1b4e;      /* Violet secondaire */
    --accent-purple: #8b5cf6;       /* Violet accent */
    --accent-pink: #ec4899;         /* Rose accent */
    --accent-blue: #3b82f6;         /* Bleu accent */
    --accent-cyan: #06b6d4;         /* Cyan accent */
    --accent-green: #10b981;        /* Vert (succès) */
    --accent-orange: #f59e0b;       /* Orange (attention) */
    --accent-red: #ef4444;          /* Rouge (erreur/urgence) */
}
```

### Modifications courantes

1. **Changer la durée du timer** : Ligne 2443 (JavaScript)
   ```javascript
   let timeRemaining = 30 * 60; // 30 minutes en secondes
   ```

2. **Modifier les seuils d'alerte** : Ligne 2454-2460 (JavaScript)
   ```javascript
   if (timeRemaining <= 300) // 5 minutes = alerte jaune
   if (timeRemaining <= 60)  // 1 minute = alerte rouge
   ```

3. **Ajouter une épreuve** : Dupliquer la structure HTML d'une épreuve existante

4. **Personnaliser les couleurs** : Modifier les variables CSS dans `:root`

## 📱 Compatibilité navigateurs

- ✅ Chrome 90+ (Recommandé)
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Navigateurs mobiles (iOS Safari, Chrome Mobile)

## 📊 Performance & Accessibilité

### Optimisations implémentées

- **Lazy loading** pour les animations et transitions
- **CDN** pour Bootstrap et polices (performance optimale)
- **Méta-données SEO** complètes
- **Sémantique HTML5** appropriée
- **Accessibilité** : Labels ARIA, navigation clavier, contraste élevé

### Objectifs Lighthouse

- 🟢 Performance : 90+
- 🟢 Accessibilité : 95+
- 🟢 Bonnes pratiques : 100
- 🟢 SEO : 100

## 🎓 Utilisation pédagogique

### Scénarios d'utilisation

1. **Entraînement individuel**
   - Auto-évaluation avant l'examen
   - Révision du vocabulaire technique
   - Familiarisation avec le format

2. **Séances en présentiel**
   - Simulation d'examen en classe
   - Correction collective avec explications
   - Débriefing des difficultés rencontrées

3. **Travail à distance**
   - Devoirs à la maison
   - Suivi de progression
   - Révisions autonomes

### Conseils pédagogiques

- ⏱️ **Respecter le temps** - Ne pas dépasser 30 minutes par épreuve
- 📖 **Lire attentivement** - La documentation contient toutes les réponses
- 📝 **Prendre des notes** - Vocabulaire nouveau à réviser
- 🔄 **Répéter** - Refaire les épreuves pour ancrer les connaissances
- 💬 **Échanger** - Discuter des réponses avec d'autres apprenants

## 📄 Licence & Crédits

### Propriété
© 2026 **MODE 83** - Centre de formation au numérique  
Draguignan, Var (83), France  
Établissement créé en 1996

### Auteur
**Jean-Claude** - Formateur et médiateur numérique MODE 83

### Certification
- Formation certifiée par le **Ministère du Travail**
- **RNCP n°37674** - Développeur Web & Web Mobile
- 70 heures d'anglais technique - Niveau B1 CECRL

### Technologies tierces
- Bootstrap 5.3.0 - MIT License
- Bootstrap Icons 1.11.0 - MIT License
- Google Fonts (Outfit, JetBrains Mono, Source Serif 4) - Open Font License

## 📞 Contact & Support

**MODE 83**  
Centre de formation au numérique  
Draguignan, Var (83)

**Formateur :** Jean-Claude  
**Spécialité :** Développement Web & Médiation Numérique

### Liens utiles
- 📋 [Fiche RNCP 37674](https://www.francecompetences.fr/recherche/rncp/37674/)
- 🌐 Site MODE 83 : À compléter
- 📧 Contact : À compléter

## 🔄 Mises à jour & Évolutions

### Version actuelle : 1.0 (2026)

**Changelog :**
- ✨ Version initiale avec 5 épreuves complètes
- ⏱️ Timer fonctionnel avec alertes visuelles
- 📚 Section vocabulaire technique complète
- 🎨 Design moderne avec glassmorphism
- 📱 Interface responsive et accessible

### Évolutions possibles
- [ ] Mode sombre / clair (toggle)
- [ ] Sauvegarde de la progression (localStorage)
- [ ] Score et statistiques par épreuve
- [ ] Export des résultats en PDF
- [ ] Ajout de nouvelles épreuves
- [ ] Audio pour la prononciation
- [ ] Mode révision sans timer
- [ ] Flashcards pour le vocabulaire
- [ ] Exercices de grammaire

## 🤝 Contribution & Feedback

Pour toute suggestion d'amélioration :
1. Contacter directement MODE 83
2. Proposer des corrections ou améliorations
3. Signaler des bugs ou problèmes techniques

Les contributions des formateurs et apprenants sont les bienvenues !

## 📚 Ressources complémentaires

### Documentation technique en anglais
- [MDN Web Docs](https://developer.mozilla.org/en-US/) - Documentation développement web
- [W3Schools](https://www.w3schools.com/) - Tutoriels et références
- [Stack Overflow](https://stackoverflow.com/) - Forum de développeurs

### Apprentissage de l'anglais
- [Duolingo](https://www.duolingo.com/) - Apprentissage général
- [Codecademy](https://www.codecademy.com/) - Cours en anglais
- [freeCodeCamp](https://www.freecodecamp.org/) - Tutoriels techniques en anglais

### Certification CECRL
- [Cadre Européen Commun de Référence pour les Langues](https://www.coe.int/fr/web/common-european-framework-reference-languages)
- Tests de niveau B1 : compréhension écrite et vocabulaire technique

## 🏆 Conseils pour réussir l'épreuve

1. **Avant l'examen**
   - ✅ S'entraîner régulièrement avec cet outil
   - ✅ Mémoriser le vocabulaire technique de base
   - ✅ Lire de la documentation en anglais régulièrement
   - ✅ Pratiquer la lecture rapide et la compréhension

2. **Pendant l'examen**
   - ⏱️ Gérer son temps (30 minutes)
   - 📖 Lire d'abord toute la documentation
   - 🎯 Repérer les mots-clés dans les questions
   - ✍️ Rédiger des réponses claires et concises

3. **Stratégies gagnantes**
   - 🔍 Surligner les informations importantes
   - 📝 Noter le vocabulaire inconnu
   - 🤔 Éliminer les réponses incorrectes (QCM)
   - ✅ Vérifier ses réponses avant la fin

## 🎯 Objectifs de compétences

À la fin de l'entraînement, l'apprenant devrait être capable de :

- ✅ Lire et comprendre une documentation technique en anglais
- ✅ Identifier les mots-clés techniques dans un texte
- ✅ Répondre à des questions de compréhension
- ✅ Utiliser le vocabulaire technique approprié
- ✅ Rédiger des réponses courtes en anglais
- ✅ Gérer son temps efficacement (30 minutes)
- ✅ Travailler sans ressources externes (pas d'internet)

---

**Développé avec ❤️ par MODE 83**  
*Former les développeurs web de demain*  
*Building tomorrow's web developers*
