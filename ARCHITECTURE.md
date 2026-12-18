# 🏗️ Architecture - Seconde Vie Fashion

## Vue d'ensemble

Seconde Vie Fashion est une application web full-stack construite avec :
- **Frontend** : HTML5, CSS3, JavaScript vanille
- **Backend** : Node.js + Express
- **Base de données** : SQLite
- **Authentification** : bcryptjs + Sessions

```
┌─────────────────────────────────────────────────────────────┐
│                    CLIENT BROWSER                           │
│  (HTML/CSS/JavaScript - Page statique + interactivité)     │
└────────────────┬────────────────────────────────────────────┘
                 │ HTTP/REST
                 ▼
┌─────────────────────────────────────────────────────────────┐
│                    EXPRESS SERVER                           │
│  - Routing                                                  │
│  - Middleware (Auth, Upload)                                │
│  - API Endpoints                                            │
│  - Session Management                                       │
└────────────────┬────────────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────────────┐
│                   SQLite Database                           │
│  - Products                                                 │
│  - Customers                                                │
│  - Orders                                                   │
│  - Admin Users                                              │
└─────────────────────────────────────────────────────────────┘
```

## Structure des Fichiers

```
seconde-vie-fashion/
├── app.js                      # 🚀 Serveur principal Express
├── package.json                # 📦 Dépendances npm
├── GUIDE-UTILISATION.md        # 📖 Guide utilisateur
├── ARCHITECTURE.md             # 🏗️ Ce fichier
├── README.md                   # 📄 Documentation principale
├── test-api.sh                 # 🧪 Tests de l'API
├── .gitignore                  # 🔒 Fichiers à ignorer

public/                         # 📁 Fichiers statiques servés
├── index.html                  # 🏠 Page d'accueil
├── admin.html                  # 👨‍💼 Dashboard admin
├── admin-login.html            # 🔐 Authentification admin
├── styles.css                  # 🎨 Styles globaux (95 KB)
├── app.js                      # ⚙️ JavaScript client
└── uploads/                    # 📸 Dossier pour images produits

uploads/                        # 📁 Images téléchargées
└── [images de produits]

node_modules/                   # 📦 Dépendances installées
```

## Stack Technologique

### Backend
| Technology | Usage | Version |
|-----------|-------|---------|
| Node.js | Runtime JavaScript | 14+ |
| Express | Framework web | 4.18.2 |
| SQLite3 | Base de données | 5.1.6 |
| bcryptjs | Hachage mots de passe | 2.4.3 |
| Multer | Upload de fichiers | 1.4.5 |
| Express-session | Gestion sessions | 1.17.3 |

### Frontend
| Technology | Usage |
|-----------|-------|
| HTML5 | Structure |
| CSS3 (Grid, Flexbox) | Mise en page responsive |
| JavaScript vanille | Interactivité |
| Fetch API | Communication client-serveur |
| LocalStorage | Panier côté client |

## Base de Données

### Schéma SQLite

```sql
-- Administrateurs
CREATE TABLE admins (
    id INTEGER PRIMARY KEY,
    email TEXT UNIQUE,
    password TEXT (bcrypt)
);

-- Catégories de produits
CREATE TABLE categories (
    id INTEGER PRIMARY KEY,
    name TEXT,
    slug TEXT
);

-- Produits
CREATE TABLE products (
    id INTEGER PRIMARY KEY,
    name TEXT,
    description TEXT,
    price REAL,
    old_price REAL,
    category_id INTEGER,
    gender TEXT,
    size TEXT,
    color TEXT,
    brand TEXT,
    condition TEXT,
    image TEXT,
    created_at DATETIME,
    FOREIGN KEY(category_id) REFERENCES categories(id)
);

-- Clients
CREATE TABLE customers (
    id INTEGER PRIMARY KEY,
    name TEXT,
    email TEXT UNIQUE,
    phone TEXT,
    password TEXT (bcrypt),
    created_at DATETIME
);

-- Panier
CREATE TABLE cart (
    id INTEGER PRIMARY KEY,
    customer_id INTEGER,
    product_id INTEGER,
    quantity INTEGER,
    FOREIGN KEY(customer_id) REFERENCES customers(id),
    FOREIGN KEY(product_id) REFERENCES products(id)
);

-- Commandes
CREATE TABLE orders (
    id INTEGER PRIMARY KEY,
    customer_id INTEGER,
    total_price REAL,
    status TEXT DEFAULT 'pending',
    delivery_city TEXT,
    delivery_address TEXT,
    delivery_method TEXT,
    created_at DATETIME,
    FOREIGN KEY(customer_id) REFERENCES customers(id)
);

-- Articles de commande
CREATE TABLE order_items (
    id INTEGER PRIMARY KEY,
    order_id INTEGER,
    product_id INTEGER,
    quantity INTEGER,
    price REAL,
    FOREIGN KEY(order_id) REFERENCES orders(id),
    FOREIGN KEY(product_id) REFERENCES products(id)
);
```

## Routes API

### Public Routes

```
GET  /                          # Page d'accueil
GET  /api/products              # Liste des produits avec filtres
GET  /api/products/:id          # Détail d'un produit
GET  /api/categories            # Listes des catégories
```

### Authentication Routes

```
POST /api/register              # Inscription client
POST /api/login                 # Connexion client
GET  /api/logout                # Déconnexion
```

### Cart Routes (Authentifié)

```
POST /api/cart/add              # Ajouter au panier
GET  /api/cart                  # Récupérer le panier
DELETE /api/cart/:product_id    # Supprimer du panier
```

### Order Routes (Authentifié)

```
POST /api/orders                # Créer une commande
GET  /api/orders                # Récupérer les commandes du client
```

### Admin Routes (Authentifié)

```
POST   /api/admin/products      # Créer un produit
PUT    /api/admin/products/:id  # Modifier un produit
DELETE /api/admin/products/:id  # Supprimer un produit
GET    /api/admin/orders        # Liste de toutes les commandes
GET    /api/admin/stats         # Statistiques
POST   /admin/login             # Connexion admin
GET    /admin/logout            # Déconnexion admin
```

## Flux de Données

### Achat d'un produit
```
1. Client browse /                      (GET /)
2. Frontend fetch /api/products         (GET API)
3. Backend query SQLite products table
4. Response JSON products list
5. Frontend display products
6. Client click product
7. Frontend fetch /api/products/:id     (GET API)
8. Backend query product details
9. Frontend show modal with details
```

### Panier et Commande
```
1. Client authenticated? YES
2. Add to cart
3. POST /api/cart/add with product_id
4. Backend insert into cart table
5. Response success
6. Frontend update cart count
7. Client checkout
8. POST /api/orders with delivery info
9. Backend create order + order_items
10. Backend delete cart items
11. Response order confirmation
12. Frontend show success message
```

### Gestion produits admin
```
1. Admin login /admin/login
2. POST /admin/login
3. Backend authenticate + create session
4. Frontend redirect to /admin
5. Admin view dashboard
6. fetch /api/admin/stats
7. Backend return statistics
8. Admin add product
9. POST /api/admin/products (multipart form-data)
10. Backend save image + insert product
11. Response product created
12. Frontend refresh product list
```

## Sécurité

### Implémentée
- ✅ Mots de passe chiffrés (bcryptjs)
- ✅ Sessions côté serveur
- ✅ Paramètres préparés (Protection SQL injection)
- ✅ Validation des entrées
- ✅ CORS basique

### À Améliorer
- 🔲 HTTPS/SSL en production
- 🔲 Rate limiting
- 🔲 CSRF protection
- 🔲 Content Security Policy
- 🔲 Input sanitization (DOMPurify)
- 🔲 JWT tokens
- 🔲 2FA pour admin

## Performance

### Optimisations
- ✅ Static file serving
- ✅ Compression des images
- ✅ SQL query optimization
- ✅ Responsive images

### À Faire
- 🔲 Caching (Redis)
- 🔲 CDN pour images
- 🔲 Database indexing
- 🔲 Lazy loading
- 🔲 Service Worker

## Scalabilité

### Architecture actuelle
- Serveur unique avec SQLite
- Adapté pour : < 1 000 produits, < 10 000 clients

### Pour croissance
1. **Multi-serveur** : Passer à PostgreSQL + load balancer
2. **Cache** : Redis pour sessions + cache produits
3. **Storage** : AWS S3 pour images
4. **API** : Microservices architecture
5. **Frontend** : React/Vue pour SPA

## Déploiement

### Heroku
```bash
heroku create seconde-vie-fashion
git push heroku main
heroku config:set NODE_ENV=production
heroku ps:scale web=1
```

### DigitalOcean
```bash
# SSH into server
ssh root@your_server_ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone repo
git clone repo_url
cd seconde-vie-fashion
npm install
npm install -g pm2

# Start with PM2
pm2 start app.js --name "seconde-vie"
pm2 startup
pm2 save

# Setup Nginx reverse proxy
# (configuration needed)
```

### AWS EC2
Similaire à DigitalOcean, ajouter :
- S3 bucket pour images
- RDS pour PostgreSQL
- CloudFront pour CDN
- Route 53 pour DNS

## Maintenance

### Backups
```bash
# Backup database
cp database.db backups/database_$(date +%Y%m%d).db

# Backup images
tar -czf backups/uploads_$(date +%Y%m%d).tar.gz uploads/
```

### Monitoring
À implémenter :
- Application logs
- Database query monitoring
- Server health checks
- Error tracking (Sentry)

## Développement

### Variables d'environnement (.env)
```
NODE_ENV=development
PORT=3000
DATABASE_URL=sqlite:./app.db
SESSION_SECRET=your-secret-key
ADMIN_EMAIL=admin@secondevie.com
```

### Scripts npm
```bash
npm start          # Lancer le serveur
npm run dev        # Lancer en dev mode
npm test           # Lancer les tests
```

## Versioning

- Current: v1.0.0
- Node: 14+ LTS
- Express: 4.18.2

## Support et Contact

- **Issue Tracker** : [À ajouter]
- **Email** : contact@secondevie.com
- **Documentation** : Ce dossier

---

**Made with ❤️ for Seconde Vie Fashion**
