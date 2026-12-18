# 🛍️ Seconde Vie Fashion - E-Commerce Boutique

Une boutique e-commerce complète et fonctionnelle spécialisée dans la vente de vêtements d'occasion pour femmes, hommes et enfants.

## 🌟 Caractéristiques

### Pour les clients
- ✅ Catalogue complet avec filtrage par genre, catégorie, couleur, prix et état
- ✅ Recherche de produits avancée
- ✅ Panier fonctionnel avec calcul des frais de livraison
- ✅ Système de commande avec paiement à la livraison (Cash on Delivery)
- ✅ Authentification client (inscription/connexion)
- ✅ Suivi des commandes
- ✅ Responsive design (mobile, tablette, desktop)

### Pour l'administrateur
- ✅ Tableau de bord avec statistiques
- ✅ Gestion complète des produits (CRUD) avec upload d'images
- ✅ Gestion des commandes
- ✅ Gestion des clients
- ✅ Authentification sécurisée

## 🎨 Design

- **Couleurs** : Beige, Blanc Cassé, Noir, Vert Sauge
- **Fonts** : Segoe UI, moderne et épuré
- **Style** : Minimaliste, professionnel et tendance
- **Responsive** : Adapté à tous les appareils

## 🔧 Stack Technologique

### Backend
- **Framework** : Node.js + Express
- **Base de données** : SQLite
- **Authentification** : bcryptjs + Sessions
- **Upload de fichiers** : Multer

### Frontend
- **HTML5** : Structure sémantique
- **CSS3** : Design responsive avec Grid et Flexbox
- **JavaScript vanille** : Pas de framework

## 📦 Installation

### Prérequis
- Node.js 14+
- npm ou yarn

### Étapes

1. **Cloner ou télécharger le projet**
```bash
cd seconde-vie-fashion
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Lancer le serveur**
```bash
npm start
```

4. **Accéder à l'application**
- Site : http://localhost:3000
- Admin : http://localhost:3000/admin/login

## 👨‍💼 Identifiants par défaut

### Administrateur
- **Email** : admin@secondevie.com
- **Mot de passe** : admin123

## 📋 Pages et Fonctionnalités

### Page d'Accueil (`/`)
- Hero section avec appel à l'action
- Avantages de la boutique
- Catalogue de produits mis en avant

### Boutique (`/#shop`)
- Grille de produits responsive
- Filtres par genre, catégorie, recherche, tri et prix
- Modal de détails produit
- Bouton d'ajout au panier

### Panier (`/cart`)
- Drawer latéral
- Liste des articles avec quantités
- Calcul automatique du total et frais de livraison
- Validation du stock

### Checkout (`/checkout`)
- Formulaire de livraison
- Choix du mode de livraison
- Résumé de la commande
- Confirmation immédiate

### Admin (`/admin`)
- Dashboard avec statistiques
- Gestion des produits avec upload d'images
- Gestion des commandes
- Gestion des clients
- Authentification sécurisée

## 🛡️ Sécurité

- Mots de passe hashés avec bcryptjs
- Sessions sécurisées
- Validation des entrées
- Protection contre les injections SQL (Prepared Statements)

## 💳 Paiement et Livraison

### Modes de paiement
- Paiement à la livraison (Cash on Delivery)

### Livraison
- Livraison partout au Maroc
- Frais : 35 MAD (gratuit à partir de 500 MAD)
- Retrait en magasin gratuit

## 📱 Responsive Design

- **Desktop** : Expérience optimale
- **Tablette** : Layout adapté
- **Mobile** : Navigation, grille et modals adaptées

## 🚀 Déploiement

### Heroku
```bash
heroku create seconde-vie-fashion
git push heroku main
heroku open
```

### DigitalOcean / AWS
1. Installer Node.js sur le serveur
2. Cloner le projet
3. Installer les dépendances
4. Lancer avec PM2 : `pm2 start app.js --name "seconde-vie"`

## 📝 Structure du Projet

```
seconde-vie-fashion/
├── app.js                    # Serveur Express principal
├── package.json             # Dépendances
├── public/
│   ├── index.html          # Page d'accueil
│   ├── admin.html          # Tableau de bord admin
│   ├── admin-login.html    # Connexion admin
│   ├── styles.css          # Styles globaux
│   ├── app.js              # JavaScript client
│   └── uploads/            # Dossier pour les images
├── README.md               # Ce fichier
└── .gitignore              # Fichiers à ignorer
```

## 🎯 Prochaines améliorations

- [ ] Intégration de paiement électronique (Stripe, PayPal)
- [ ] Notifications par email/SMS
- [ ] Système d'avis clients
- [ ] Blog et conseils de mode
- [ ] Mobile app (React Native)
- [ ] Intégration Instagram pour galerie
- [ ] Dashboard analytics avancé
- [ ] Système de promotions automatiques

## 👥 Support

Pour toute question ou problème : contact@secondevie.com

---

**Seconde Vie Fashion** - Mode d'occasion, nouvelle vie ♻️
