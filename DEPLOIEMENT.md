# 🚀 Guide de Déploiement - Seconde Vie Fashion

## Déployer sur Heroku (Gratuit & Facile)

### Étape 1️⃣ : Créer les Comptes Gratuits

#### GitHub
1. Allez à https://github.com
2. Cliquez sur **"Sign up"**
3. Créez un compte gratuit
4. Vérifiez votre email

#### Heroku
1. Allez à https://www.heroku.com
2. Cliquez sur **"Sign up"**
3. Créez un compte gratuit
4. Vérifiez votre email

---

### Étape 2️⃣ : Configurer GitHub Desktop (Simple)

**Option A: Avec GitHub Desktop (Facile - Recommandé)**

1. Téléchargez https://desktop.github.com
2. Installez et ouvrez GitHub Desktop
3. Connectez-vous avec votre compte GitHub
4. Cliquez **"Add"** → **"Add Local Repository"**
5. Sélectionnez le dossier `/home/user/seconde-vie-fashion`
6. Cliquez **"Publish repository"**
7. Nommez-le **"seconde-vie-fashion"**
8. Cliquez **"Publish Repository"**

✅ Votre code est maintenant sur GitHub!

---

**Option B: Avec Terminal (Pour avancés)**

```bash
cd /home/user/seconde-vie-fashion

# Ajouter votre repo GitHub
git remote add origin https://github.com/VOTRE_USERNAME/seconde-vie-fashion.git
git branch -M main
git push -u origin main
```

---

### Étape 3️⃣ : Déployer sur Heroku

#### Méthode 1️⃣ : Via Heroku Dashboard (Le Plus Simple)

1. Allez à https://dashboard.heroku.com
2. Connectez-vous
3. Cliquez **"New"** → **"Create new app"**
4. Nommez votre app: **`seconde-vie-fashion`** (ou un autre nom unique)
5. Choisissez la région: **Europe**
6. Cliquez **"Create app"**
7. Allez à l'onglet **"Deploy"**
8. Sélectionnez **"GitHub"** comme méthode de déploiement
9. Connectez votre compte GitHub
10. Cherchez **"seconde-vie-fashion"** et cliquez **"Connect"**
11. Allez en bas et cliquez **"Deploy Branch"**
12. Attendez que ça finisse (2-3 minutes)
13. Cliquez **"View"** pour accéder à votre app!

✅ Votre app est en ligne! 🎉

---

#### Méthode 2️⃣ : Via Heroku CLI (Pour avancés)

```bash
# Installer Heroku CLI
# Windows/Mac: https://devcenter.heroku.com/articles/heroku-cli
# Linux:
curl https://cli-assets.heroku.com/install.sh | sh

# Connexion
heroku login

# Créer l'app
heroku create seconde-vie-fashion

# Déployer
git push heroku main

# Ouvrir
heroku open
```

---

## 📱 Votre URL en Ligne

Après le déploiement, votre app sera accessible à:

```
https://seconde-vie-fashion.herokuapp.com
```

(Remplacez "seconde-vie-fashion" par le nom que vous avez choisi)

---

## 🔐 Admin sur Heroku

L'admin fonctionne exactement comme en local:

```
URL: https://seconde-vie-fashion.herokuapp.com/admin/login
Email: admin@secondevie.com
Mot de passe: admin123
```

---

## 🛠️ Mise à Jour de l'App

Après avoir déployé, si vous modifiez le code:

**GitHub Desktop:**
1. Faites vos modifications
2. Écrivez un message de commit
3. Cliquez **"Commit to main"**
4. Cliquez **"Push origin"**
5. Heroku redéploie automatiquement!

**Terminal:**
```bash
git add .
git commit -m "Votre message"
git push origin main
# Heroku redéploie automatiquement
```

---

## ⚠️ Points Importants

### Base de Données
- 🔄 La base de données est **réinitialisée** à chaque redéploiement
- 💾 Pour persister les données, il faut utiliser PostgreSQL (payant sur Heroku)

### Fichiers Téléchargés
- 📸 Les images sont supprimées à chaque redémarrage
- 💾 Pour les conserver, utilisez AWS S3 (à ajouter)

### Limites Gratuites
- ⏰ App met en sommeil après 30 min d'inactivité
- ⏱️ Elle se réveille automatiquement à la première visite
- 📊 Jusqu'à 1000 heures/mois (suffisant)

---

## 🎯 Checklist Déploiement

- [ ] Compte GitHub créé
- [ ] Compte Heroku créé
- [ ] Code pushé sur GitHub
- [ ] App créée sur Heroku
- [ ] Déploiement effectué
- [ ] App accessible en ligne
- [ ] Admin fonctionne
- [ ] Produits affichés

---

## 🚨 Dépannage

### L'app affiche une erreur

1. Allez sur Heroku Dashboard
2. Cliquez sur votre app
3. Allez à l'onglet **"More"** → **"View logs"**
4. Cherchez l'erreur rouge

### L'app met du temps à démarrer

C'est normal la première fois! Attendez 30 secondes.

### Admin login ne fonctionne pas

- Vérifiez l'email: `admin@secondevie.com`
- Vérifiez le mot de passe: `admin123`

---

## 📞 Support

- **Heroku Docs**: https://devcenter.heroku.com
- **GitHub Help**: https://help.github.com
- **Email**: contact@secondevie.com

---

**Félicitations! Votre boutique est en ligne!** 🚀✨
