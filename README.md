# 🌹 Site de Fiançailles – Anas & Lynda

Site d'invitation avec sauvegarde des RSVP en base de données SQLite.

---

## 📁 Structure du projet

```
fiancailles/
├── server.js          ← Serveur Node.js + API
├── package.json       ← Dépendances
├── public/
│   └── index.html     ← Le site web
└── db/
    └── rsvp.db        ← Base SQLite (créée automatiquement)
```

---

## 🚀 Installation & Démarrage

### 1. Installer Node.js
Téléchargez Node.js sur https://nodejs.org (version 18 ou supérieure)

### 2. Installer les dépendances
```bash
cd fiancailles
npm install
```

### 3. Lancer le serveur
```bash
npm start
```

Le site sera accessible sur **http://localhost:3000**

---

## 🗄️ Base de données

Les RSVP sont sauvegardés dans `db/rsvp.db` (SQLite).

**Table `invites` :**
| Colonne     | Type     | Description              |
|-------------|----------|--------------------------|
| id          | INTEGER  | Identifiant auto         |
| nom         | TEXT     | Nom de l'invité          |
| telephone   | TEXT     | Numéro (chiffres seuls)  |
| created_at  | DATETIME | Date de confirmation     |

### Voir la liste des invités
Ouvrez dans votre navigateur :
```
http://localhost:3000/api/invites?key=anas-lynda-2025
```

---

## 🌐 Hébergement

### Option 1 — Render.com (gratuit)
1. Créez un compte sur https://render.com
2. Nouveau service → "Web Service"
3. Connectez votre dépôt GitHub
4. Start command : `npm start`

### Option 2 — Railway.app (facile)
1. Créez un compte sur https://railway.app
2. "New Project" → Deploy from GitHub
3. Variables d'environnement : `PORT=3000`

### Option 3 — VPS (OVH, Hetzner…)
```bash
# Sur votre serveur
git clone <votre-repo>
cd fiancailles
npm install
# Installer PM2 pour garder le serveur actif
npm install -g pm2
pm2 start server.js --name fiancailles
pm2 startup
pm2 save
```

---

## 🔧 Personnalisation rapide

Dans `public/index.html`, cherchez et modifiez :
- **Noms** : `Anas` et `Lynda`
- **Date** : `2025-08-01T18:00:00`
- **Adresse** : `Dar Lynda / El Menzah 2`
- **Clé admin** dans `server.js` : `anas-lynda-2025`
