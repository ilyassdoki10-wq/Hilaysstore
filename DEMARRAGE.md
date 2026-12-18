# 🚀 Guide de Démarrage - Seconde Vie Fashion

## ⚡ Démarrage Rapide (2 minutes)

### 1. Installer les dépendances
```bash
npm install
```

### 2. Lancer l'application
```bash
npm start
```

Vous verrez :
```
🚀 Boutique Seconde Vie Fashion en ligne sur http://localhost:3000
Base de données SQLite connectée
```

### 3. Accéder à l'application

**Client** : http://localhost:3000
**Admin** : http://localhost:3000/admin/login

## 📋 Identifiants Admin

```
Email : admin@secondevie.com
Mot de passe : admin123
```

## 🧪 Tester l'application

```bash
bash test-api.sh
```

Cela lance 8 tests automatiques pour vérifier que tout fonctionne.

## 📱 Première Utilisation

### Pour tester en tant que client :

1. Allez à http://localhost:3000
2. Explorez les produits
3. Cliquez sur **👤 Compte** > **Inscription**
4. Créez un compte
5. Ajoutez des produits au panier
6. Allez au checkout
7. Complétez la commande

### Pour tester en tant que admin :

1. Allez à http://localhost:3000/admin/login
2. Utilisez les identifiants ci-dessus
3. Explorez le dashboard
4. Ajoutez un nouveau produit
5. Consultez les statistiques

## 📂 Structure du Projet

```
seconde-vie-fashion/
├── app.js                 ← Serveur principal
├── package.json           ← Dépendances
├── public/
│   ├── index.html         ← Page client
│   ├── admin.html         ← Dashboard admin
│   ├── styles.css         ← CSS
│   └── app.js             ← JavaScript client
├── GUIDE-UTILISATION.md   ← Guide complet
├── ARCHITECTURE.md        ← Architecture technique
└── README.md              ← Documentation

```

## 🎯 Fonctionnalités Incluses

✅ Catalogue de 6 produits d'exemple
✅ Authentification client & admin
✅ Panier fonctionnel
✅ Système de commande
✅ Gestion des produits (CRUD)
✅ Dashboard admin
✅ Statistiques
✅ Design responsive 100%
✅ API REST complète
✅ Base de données SQLite

## 🔧 Ports

- Application : **3000**
- Base de données : **SQLite (fichier)**

## 📖 Documentation Complète

- `README.md` - Vue d'ensemble
- `GUIDE-UTILISATION.md` - Guide utilisateur détaillé
- `ARCHITECTURE.md` - Architecture technique
- `test-api.sh` - Tests automatisés

## 💾 Données Persistantes

**Actuellement** : Base de données en mémoire
- Les données sont réinitialisées au redémarrage

**Pour persister** : Modifiez `app.js` ligne 20 :
```javascript
// Avant (mémoire)
const db = new sqlite3.Database(':memory:');

// Après (fichier)
const db = new sqlite3.Database('app.db');
```

## 🐛 Dépannage

### L'application ne démarre pas
```bash
# Vérifiez Node.js
node --version

# Réinstallez les dépendances
rm -rf node_modules package-lock.json
npm install

# Relancez
npm start
```

### Port 3000 déjà utilisé
```bash
# Trouvez le processus
lsof -i :3000

# Tuez le processus
kill -9 <PID>
```

### Erreurs de base de données
```bash
# Arrêtez l'application
# Supprimez le fichier app.db
rm app.db

# Redémarrez
npm start
```

## 🌍 Déploiement Rapide

### Heroku (5 minutes)
```bash
heroku login
heroku create seconde-vie-fashion
git push heroku main
heroku open
```

### DigitalOcean / VPS
```bash
# Sur votre serveur
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt-get install -y nodejs

git clone <votre-repo>
cd seconde-vie-fashion
npm install
npm install -g pm2
pm2 start app.js
pm2 startup
pm2 save
```

## 📊 Architecture

```
Client Browser (HTML/CSS/JS)
        ↕ (REST API)
Express Server (Node.js)
        ↕ (SQL)
SQLite Database
```

## 🎨 Personnalisation

### Changer les couleurs
Éditez `public/styles.css` lignes 8-13:
```css
:root {
    --primary: #1f2a6b;      ← Bleu principal
    --secondary: #c9a876;    ← Beige doré
    --accent: #7cb342;       ← Vert sauge
    --light: #f5f1ed;        ← Beige clair
    --dark: #2d2d2d;         ← Noir
}
```

### Changer les produits par défaut
Éditez `app.js` lignes 125-135

### Changer les identifiants admin
Éditez `app.js` ligne 97

## 📞 Support

- **Problèmes** : Consultez ARCHITECTURE.md
- **Guide complet** : Consultez GUIDE-UTILISATION.md
- **Email** : contact@secondevie.com

## ✨ Prochaines Étapes

1. **Paiement** : Intégrer Stripe/PayPal
2. **Email** : Notifications de commande
3. **Images** : Stockage S3
4. **Blog** : Conseils mode
5. **Mobile** : Application native

---

**Bon courage ! 🚀**

Seconde Vie Fashion - Mode d'occasion, nouvelle vie ♻️
