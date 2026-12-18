# 📖 Guide d'Utilisation - Seconde Vie Fashion

## 🚀 Démarrage Rapide

### Pour les clients

#### 1. Accéder à la boutique
- Ouvrez votre navigateur
- Allez à **http://localhost:3000**
- Explorez le catalogue de vêtements

#### 2. Chercher un produit
- Utilisez la **barre de recherche**
- Filtrez par **genre** (Femme, Homme, Enfant)
- Filtrez par **catégorie** (Robes, Pantalons, etc.)
- Triez par **prix ou nouveautés**

#### 3. Voir les détails d'un produit
- Cliquez sur **"Voir les détails"** sur une carte produit
- Consultez la description complète
- Vérifiez l'état du vêtement
- Voyez le prix avec réduction si applicable

#### 4. Créer un compte
- Cliquez sur **👤 Compte** dans la navigation
- Allez à l'onglet **"Inscription"**
- Remplissez vos informations (Nom, Email, Téléphone, Mot de passe)
- Cliquez sur **"S'inscrire"**

#### 5. Ajouter au panier
- Ouvrez un produit
- Ajustez la **quantité** si nécessaire
- Cliquez sur **"Ajouter au panier"**
- Consultez le badge de panier dans la navigation

#### 6. Commander
- Cliquez sur **🛒 Panier** dans la navigation
- Vérifiez votre liste d'articles
- Cliquez sur **"Commander"**
- Remplissez votre adresse de livraison
- Choisissez le mode de livraison (Domicile ou Retrait)
- Vérifiez le total
- Cliquez sur **"Confirmer la commande"**

#### 7. Paiement
- **Paiement à la livraison** (Cash on Delivery)
- Payez le livreur quand vous recevez votre commande

### Tarifs de Livraison

| Montant de la commande | Frais de livraison |
|------------------------|--------------------|
| Moins de 500 MAD       | 35 MAD            |
| 500 MAD ou plus        | Gratuit           |
| Retrait en magasin     | Gratuit           |

---

## 👨‍💼 Pour les Administrateurs

### 1. Accéder au panel admin
- Allez à **http://localhost:3000/admin/login**
- Connectez-vous avec :
  - **Email** : admin@secondevie.com
  - **Mot de passe** : admin123

### 2. Tableau de Bord
Le tableau de bord affiche :
- 📊 Total de produits en stock
- 👥 Nombre de clients
- 📦 Nombre de commandes
- 💰 Chiffre d'affaires total

### 3. Gestion des Produits

#### Ajouter un produit
1. Allez à l'onglet **"👕 Produits"**
2. Cliquez sur **"➕ Ajouter un produit"**
3. Remplissez le formulaire :
   - **Nom** : Nom descriptif du vêtement
   - **Description** : Détails complets (couleur, matière, vintage, etc.)
   - **Prix** : Prix de vente en MAD
   - **Ancien prix** : Prix original (pour afficher la réduction)
   - **Catégorie** : Robes, Pantalons, Chemises, etc.
   - **Genre** : Femme, Homme, Enfant
   - **Taille** : S, M, L, XL, etc.
   - **Couleur** : Couleur principale
   - **Marque** : Marque du vêtement
   - **État** : Comme neuf, Très bon état, Bon état
   - **Photo** : Téléchargez une image du produit
4. Cliquez sur **"Enregistrer le produit"**

#### Modifier un produit
1. Allez à l'onglet **"👕 Produits"**
2. Dans le tableau, cliquez sur **"✏️ Modifier"**
3. Modifiez les informations
4. Cliquez sur **"Enregistrer le produit"**

#### Supprimer un produit
1. Allez à l'onglet **"👕 Produits"**
2. Dans le tableau, cliquez sur **"🗑️ Supprimer"**
3. Confirmez la suppression

### 4. Gestion des Commandes

1. Allez à l'onglet **"📦 Commandes"**
2. Consultez toutes les commandes avec :
   - Numéro de commande
   - Nom du client
   - Montant total
   - Ville de livraison
   - Statut (pending, shipped, delivered)
   - Date de commande
3. Cliquez sur **"👁️ Voir"** pour les détails

### 5. Gestion des Clients

1. Allez à l'onglet **"👥 Clients"**
2. Consultez la liste des clients enregistrés avec :
   - Nom complet
   - Email
   - Téléphone
   - Date d'inscription

### 6. Meilleurs Pratiques pour les Produits

#### Pour de belles photos
- Utilisez un fond blanc ou neutre
- Éclairage naturel si possible
- Photo de face et de profil si possible
- Format : JPG ou PNG
- Résolution : 800x800px minimum

#### Description optimale
- Incluez les détails techniques (matière, composition)
- Mentionnez si c'est un vintage
- Décrivez l'état réel du produit
- Mettez en avant les points forts
- Signalez les défauts si présents

#### Prix compétitif
- Analysez les prix du marché
- Versez un rabais pour les bons états
- Utilisez "Ancien prix" pour montrer la réduction
- Arrondissez à 50 MAD pour la psychology des prix

---

## 💡 Conseils Importants

### Pour les clients

1. **Lire attentivement** la description et l'état
2. **Vérifier la taille** avant de commander
3. **Contacter via WhatsApp** si vous avez des questions
4. **Paiement sécurisé** : Payez à la livraison
5. **Chercher les bonnes affaires** : Les "Très bon état" sont souvent les meilleures

### Pour les administrateurs

1. **Mettre à jour régulièrement** le catalogue
2. **Vérifier les photos** avant de publier
3. **Répondre rapidement** aux clients
4. **Gérer le stock** attentivement
5. **Analyser les ventes** pour améliorer l'offre

---

## 🆘 Dépannage

### Je ne peux pas me connecter
- Vérifiez que vous avez créé un compte
- Vérifiez l'orthographe de votre email
- Réinitialisez votre mot de passe (fonctionnalité à ajouter)

### Le produit ne s'ajoute pas au panier
- Vérifiez que vous êtes connecté
- Vérifiez la quantité
- Rafraîchissez la page

### La commande ne se valide pas
- Remplissez tous les champs requis
- Vérifiez votre panier
- Réessayez

### Image non chargée
- Vérifiez le format (JPG, PNG)
- Vérifiez la taille du fichier
- Réuploadez l'image

---

## 📱 Utilisation Mobile

L'application est **100% responsive** :
- ✅ Navigation adaptée
- ✅ Grille produits responsive
- ✅ Modals tactiles
- ✅ Formulaires mobiles
- ✅ Panier drawer latéral

---

## 🔐 Sécurité

- **Mots de passe** : Chiffrés avec bcryptjs
- **Sessions** : Sécurisées côté serveur
- **Images** : Stockées sur le serveur
- **Données** : SQLite local
- **HTTPS** : À ajouter en production

---

## 📞 Contact Support

Pour toute question :
- **Email** : contact@secondevie.com
- **WhatsApp** : [Lien WhatsApp Business]
- **Téléphone** : +212 6 XX XXX XXX

---

**Merci de faire partie de Seconde Vie Fashion!** ♻️
