# 🔍 Agent Recherche Web — IA

Un agent IA autonome qui cherche sur le web et synthétise les réponses.
Propulsé par Claude (Anthropic).

---

## 🚀 Installation (5 minutes)

### 1. Installer Node.js
Télécharge et installe Node.js sur https://nodejs.org (version 18+)

### 2. Obtenir ta clé API Anthropic
- Crée un compte sur https://console.anthropic.com
- Va dans "API Keys" et crée une clé
- Copie la clé (commence par `sk-ant-...`)

### 3. Lancer le projet

```bash
# Dans le dossier du projet :
npm install

# Sur Mac/Linux :
export ANTHROPIC_API_KEY="sk-ant-ta-cle-ici"

# Sur Windows (PowerShell) :
$env:ANTHROPIC_API_KEY="sk-ant-ta-cle-ici"

# Démarrer le serveur :
npm start
```

### 4. Ouvrir dans le navigateur
Aller sur → http://localhost:3000

---

## 💰 Comment vendre ce projet aux Comores

### Prix suggérés :
- **Installation + formation** : 150 000 – 300 000 KMF
- **Abonnement mensuel** (hébergement + maintenance) : 30 000 – 80 000 KMF/mois
- **Version personnalisée** (logo, couleurs, questions prédéfinies) : +100 000 KMF

### Clients potentiels :
- Commerçants (prix fournisseurs, import/export)
- Agences immobilières
- Banques et microfinances
- Hôtels et agences de voyage
- Avocats et notaires
- Ministères et ONG

---

## 🛠 Personnalisation rapide

Pour changer le nom/logo : modifier `public/index.html` ligne 1 (title) et la section `.logo`

Pour changer les questions d'exemple : modifier les boutons `.chip` dans `public/index.html`

Pour changer la langue de réponse : modifier le `system` dans `server.js`

---

## 📦 Déploiement en ligne (pour les clients)

Options gratuites/pas chères :
- **Railway.app** (le plus simple, ~5$/mois)
- **Render.com** (gratuit avec limitations)
- **VPS OVH** (~3€/mois, contrôle total)
