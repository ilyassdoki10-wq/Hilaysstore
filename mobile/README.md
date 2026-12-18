# Application Android – Seconde Vie Fashion

Ce dossier emballe la boutique dans une application Android avec [Capacitor](https://capacitorjs.com).

## Comment ça marche

La boutique a besoin de son serveur Node.js (`app.js` + SQLite), qui ne peut pas tourner dans un téléphone.
L'application est donc une fenêtre plein écran vers la boutique **mise en ligne** :

1. Au premier lancement, l'appli demande l'adresse de la boutique (par ex. `https://seconde-vie.onrender.com`) et la garde en mémoire.
2. Si la variable de dépôt GitHub `SERVER_URL` est définie (Settings → Secrets and variables → Actions → Variables),
   l'adresse est intégrée à l'APK et l'appli ouvre directement la boutique.

## Obtenir l'APK

Chaque push qui touche `mobile/` lance le workflow **Application Android (APK)** :
l'APK est publié dans l'onglet **Releases** du dépôt (`apk-<branche>`), téléchargeable directement depuis le téléphone.

## Construire à la main

Prérequis : Node.js 24+, JDK 21, Android SDK.

```bash
cd mobile
npm ci
npx cap sync android
cd android && ./gradlew assembleDebug
# APK : android/app/build/outputs/apk/debug/app-debug.apk
```
