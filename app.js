const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const multer = require('multer');
const bcryptjs = require('bcryptjs');
const session = require('express-session');
const bodyParser = require('body-parser');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Créer dossier uploads s'il n'existe pas
if (!fs.existsSync('uploads')) fs.mkdirSync('uploads');

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));

app.use(session({
  secret: process.env.SESSION_SECRET || 'seconde-vie-fashion-secret-key',
  resave: false,
  saveUninitialized: true
}));

// Configuration multer pour uploads
const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// Base de données SQLite
const db = new sqlite3.Database(':memory:', (err) => {
  if (err) console.error(err);
  else console.log('Base de données SQLite connectée');
});

db.serialize(() => {
  // Table administrateurs
  db.run(`CREATE TABLE IF NOT EXISTS admins (
    id INTEGER PRIMARY KEY,
    email TEXT UNIQUE,
    password TEXT
  )`);

  // Table catégories
  db.run(`CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY,
    name TEXT,
    slug TEXT
  )`);

  // Table produits
  db.run(`CREATE TABLE IF NOT EXISTS products (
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
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(category_id) REFERENCES categories(id)
  )`);

  // Table clients
  db.run(`CREATE TABLE IF NOT EXISTS customers (
    id INTEGER PRIMARY KEY,
    name TEXT,
    email TEXT UNIQUE,
    phone TEXT,
    password TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Table panier
  db.run(`CREATE TABLE IF NOT EXISTS cart (
    id INTEGER PRIMARY KEY,
    customer_id INTEGER,
    product_id INTEGER,
    quantity INTEGER,
    FOREIGN KEY(customer_id) REFERENCES customers(id),
    FOREIGN KEY(product_id) REFERENCES products(id)
  )`);

  // Table commandes
  db.run(`CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY,
    customer_id INTEGER,
    total_price REAL,
    status TEXT DEFAULT 'pending',
    delivery_city TEXT,
    delivery_address TEXT,
    delivery_method TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(customer_id) REFERENCES customers(id)
  )`);

  // Table articles de commande
  db.run(`CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY,
    order_id INTEGER,
    product_id INTEGER,
    quantity INTEGER,
    price REAL,
    FOREIGN KEY(order_id) REFERENCES orders(id),
    FOREIGN KEY(product_id) REFERENCES products(id)
  )`);

  // Insérer les catégories
  db.run(`INSERT OR IGNORE INTO categories (name, slug) VALUES
    ('Robes', 'robes'),
    ('Pantalons', 'pantalons'),
    ('Chemises', 'chemises'),
    ('Vestes', 'vestes'),
    ('Chaussures', 'chaussures'),
    ('Accessoires', 'accessoires')
  `);

  // Admin par défaut
  const hashedPassword = bcryptjs.hashSync('admin123', 10);
  db.run(`INSERT OR IGNORE INTO admins (email, password) VALUES (?, ?)`,
    ['admin@secondevie.com', hashedPassword]
  );

  // Produits d'exemple
  const products = [
    { name: 'Robe vintage rouge', description: 'Magnifique robe vintage rouge années 80', price: 350, old_price: 500, category_id: 1, gender: 'femme', size: 'M', color: 'Rouge', brand: 'Vintage', condition: 'Très bon état', image: 'robe-rouge.jpg' },
    { name: 'Jean skinny noir', description: 'Jean noir taille haute tendance', price: 250, category_id: 2, gender: 'femme', size: 'S', color: 'Noir', brand: 'Zara', condition: 'Comme neuf', image: 'jean-noir.jpg' },
    { name: 'Chemise blanche classique', description: 'Chemise blanche intemporelle', price: 180, old_price: 299, category_id: 3, gender: 'femme', size: 'M', color: 'Blanc', brand: 'H&M', condition: 'Très bon état', image: 'chemise-blanche.jpg' },
    { name: 'Veste en cuir marron', description: 'Veste en cuir véritable marron', price: 600, old_price: 900, category_id: 4, gender: 'homme', size: 'L', color: 'Marron', brand: 'Diesel', condition: 'Très bon état', image: 'veste-cuir.jpg' },
    { name: 'Pantalon chino beige', description: 'Pantalon chino confortable', price: 200, category_id: 2, gender: 'homme', size: 'M', color: 'Beige', brand: 'Gap', condition: 'Bon état', image: 'chino-beige.jpg' },
    { name: 'Baskets enfant roses', description: 'Baskets colorées pour enfants', price: 150, old_price: 200, category_id: 5, gender: 'enfant', size: '32', color: 'Rose', brand: 'Puma', condition: 'Très bon état', image: 'baskets-rose.jpg' }
  ];

  products.forEach(p => {
    db.run(`INSERT OR IGNORE INTO products (name, description, price, old_price, category_id, gender, size, color, brand, condition, image)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [p.name, p.description, p.price, p.old_price, p.category_id, p.gender, p.size, p.color, p.brand, p.condition, p.image]
    );
  });
});

// Middleware d'authentification
const isAdmin = (req, res, next) => {
  if (req.session.admin_id) return next();
  res.redirect('/admin/login');
};

const isCustomer = (req, res, next) => {
  if (req.session.customer_id) return next();
  res.redirect('/login');
};

// ==================== ROUTES PUBLIQUES ====================

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/api/products', (req, res) => {
  const { gender, category, size, color, search, min_price, max_price, sort } = req.query;

  let query = 'SELECT * FROM products WHERE 1=1';
  let params = [];

  if (gender) {
    query += ' AND gender = ?';
    params.push(gender);
  }
  if (category) {
    query += ' AND category_id = ?';
    params.push(category);
  }
  if (size) {
    query += ' AND size = ?';
    params.push(size);
  }
  if (color) {
    query += ' AND color = ?';
    params.push(color);
  }
  if (search) {
    query += ' AND (name LIKE ? OR description LIKE ?)';
    params.push(`%${search}%`, `%${search}%`);
  }
  if (min_price) {
    query += ' AND price >= ?';
    params.push(min_price);
  }
  if (max_price) {
    query += ' AND price <= ?';
    params.push(max_price);
  }

  if (sort === 'price_asc') query += ' ORDER BY price ASC';
  else if (sort === 'price_desc') query += ' ORDER BY price DESC';
  else if (sort === 'newest') query += ' ORDER BY created_at DESC';

  db.all(query, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err });
    res.json(rows);
  });
});

app.get('/api/products/:id', (req, res) => {
  db.get('SELECT * FROM products WHERE id = ?', [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: err });
    if (!row) return res.status(404).json({ error: 'Produit non trouvé' });
    res.json(row);
  });
});

app.get('/api/categories', (req, res) => {
  db.all('SELECT * FROM categories', (err, rows) => {
    if (err) return res.status(500).json({ error: err });
    res.json(rows);
  });
});

// ==================== AUTHENTIFICATION CLIENT ====================

app.post('/api/register', (req, res) => {
  const { name, email, phone, password } = req.body;
  const hashedPassword = bcryptjs.hashSync(password, 10);

  db.run('INSERT INTO customers (name, email, phone, password) VALUES (?, ?, ?, ?)',
    [name, email, phone, hashedPassword],
    function(err) {
      if (err) return res.status(400).json({ error: 'Email déjà existant' });
      req.session.customer_id = this.lastID;
      res.json({ success: true, customer_id: this.lastID });
    }
  );
});

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  db.get('SELECT * FROM customers WHERE email = ?', [email], (err, user) => {
    if (err || !user) return res.status(400).json({ error: 'Identifiants invalides' });

    if (bcryptjs.compareSync(password, user.password)) {
      req.session.customer_id = user.id;
      res.json({ success: true });
    } else {
      res.status(400).json({ error: 'Identifiants invalides' });
    }
  });
});

app.get('/api/logout', (req, res) => {
  req.session.destroy();
  res.json({ success: true });
});

// ==================== GESTION PANIER ====================

app.post('/api/cart/add', (req, res) => {
  const { product_id, quantity } = req.body;
  const customer_id = req.session.customer_id;

  if (!customer_id) return res.status(401).json({ error: 'Non authentifié' });

  db.run('INSERT OR REPLACE INTO cart (customer_id, product_id, quantity) VALUES (?, ?, ?)',
    [customer_id, product_id, quantity],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ success: true });
    }
  );
});

app.get('/api/cart', (req, res) => {
  const customer_id = req.session.customer_id;

  if (!customer_id) return res.status(401).json({ error: 'Non authentifié' });

  db.all(`SELECT p.*, c.quantity FROM cart c
    JOIN products p ON c.product_id = p.id
    WHERE c.customer_id = ?`, [customer_id], (err, rows) => {
    if (err) return res.status(500).json({ error: err });
    res.json(rows || []);
  });
});

app.delete('/api/cart/:product_id', (req, res) => {
  const customer_id = req.session.customer_id;

  if (!customer_id) return res.status(401).json({ error: 'Non authentifié' });

  db.run('DELETE FROM cart WHERE customer_id = ? AND product_id = ?',
    [customer_id, req.params.product_id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ success: true });
    }
  );
});

// ==================== COMMANDES ====================

app.post('/api/orders', (req, res) => {
  const { delivery_city, delivery_address, delivery_method } = req.body;
  const customer_id = req.session.customer_id;

  if (!customer_id) return res.status(401).json({ error: 'Non authentifié' });

  // Calculer le total
  db.all(`SELECT p.price, c.quantity FROM cart c
    JOIN products p ON c.product_id = p.id
    WHERE c.customer_id = ?`, [customer_id], (err, items) => {

    if (!items || items.length === 0) return res.status(400).json({ error: 'Panier vide' });

    let total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Ajouter frais de livraison
    if (delivery_method === 'delivery' && total < 500) total += 35;

    // Créer la commande
    db.run('INSERT INTO orders (customer_id, total_price, delivery_city, delivery_address, delivery_method) VALUES (?, ?, ?, ?, ?)',
      [customer_id, total, delivery_city, delivery_address, delivery_method],
      function(err) {
        if (err) return res.status(500).json({ error: err });

        const order_id = this.lastID;

        // Ajouter les articles de la commande
        let completed = 0;
        items.forEach(item => {
          db.run('INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
            [order_id, item.id, item.quantity, item.price],
            () => {
              completed++;
              if (completed === items.length) {
                // Vider le panier
                db.run('DELETE FROM cart WHERE customer_id = ?', [customer_id], () => {
                  res.json({ success: true, order_id, total });
                });
              }
            }
          );
        });
      }
    );
  });
});

app.get('/api/orders', (req, res) => {
  const customer_id = req.session.customer_id;

  if (!customer_id) return res.status(401).json({ error: 'Non authentifié' });

  db.all('SELECT * FROM orders WHERE customer_id = ? ORDER BY created_at DESC', [customer_id], (err, rows) => {
    if (err) return res.status(500).json({ error: err });
    res.json(rows || []);
  });
});

// ==================== ADMIN ====================

app.post('/admin/login', (req, res) => {
  const { email, password } = req.body;

  db.get('SELECT * FROM admins WHERE email = ?', [email], (err, admin) => {
    if (err || !admin) return res.status(400).json({ error: 'Identifiants invalides' });

    if (bcryptjs.compareSync(password, admin.password)) {
      req.session.admin_id = admin.id;
      res.json({ success: true });
    } else {
      res.status(400).json({ error: 'Identifiants invalides' });
    }
  });
});

app.get('/admin/logout', (req, res) => {
  req.session.destroy();
  res.json({ success: true });
});

// CRUD Produits pour admin
app.post('/api/admin/products', isAdmin, upload.single('image'), (req, res) => {
  const { name, description, price, old_price, category_id, gender, size, color, brand, condition } = req.body;
  const image = req.file ? req.file.filename : 'placeholder.jpg';

  db.run(`INSERT INTO products (name, description, price, old_price, category_id, gender, size, color, brand, condition, image)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [name, description, price, old_price, category_id, gender, size, color, brand, condition, image],
    function(err) {
      if (err) return res.status(500).json({ error: err });
      res.json({ success: true, id: this.lastID });
    }
  );
});

app.put('/api/admin/products/:id', isAdmin, upload.single('image'), (req, res) => {
  const { name, description, price, old_price, category_id, gender, size, color, brand, condition } = req.body;
  const image = req.file ? req.file.filename : req.body.image;

  db.run(`UPDATE products SET name = ?, description = ?, price = ?, old_price = ?, category_id = ?, gender = ?, size = ?, color = ?, brand = ?, condition = ?, image = ? WHERE id = ?`,
    [name, description, price, old_price, category_id, gender, size, color, brand, condition, image, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ success: true });
    }
  );
});

app.delete('/api/admin/products/:id', isAdmin, (req, res) => {
  db.run('DELETE FROM products WHERE id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ success: true });
  });
});

app.get('/api/admin/orders', isAdmin, (req, res) => {
  db.all(`SELECT o.*, c.name, c.email FROM orders o
    JOIN customers c ON o.customer_id = c.id
    ORDER BY o.created_at DESC`, (err, rows) => {
    if (err) return res.status(500).json({ error: err });
    res.json(rows || []);
  });
});

app.get('/api/admin/stats', isAdmin, (req, res) => {
  db.all(`SELECT
    (SELECT COUNT(*) FROM products) as total_products,
    (SELECT COUNT(*) FROM customers) as total_customers,
    (SELECT COUNT(*) FROM orders) as total_orders,
    (SELECT SUM(total_price) FROM orders) as total_revenue`, (err, row) => {
    if (err) return res.status(500).json({ error: err });
    res.json(row[0] || {});
  });
});

// Servir le fichier admin
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

app.get('/admin/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin-login.html'));
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`🚀 Boutique Seconde Vie Fashion en ligne sur http://localhost:${PORT}`);
});
