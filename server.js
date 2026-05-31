const express = require('express');
const path    = require('path');
const fs      = require('fs');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── STOCKAGE JSON (pas de compilation native requise) ──
const DB_PATH = path.join(__dirname, 'db', 'rsvp.json');

if (!fs.existsSync(path.join(__dirname, 'db'))) {
  fs.mkdirSync(path.join(__dirname, 'db'));
}
if (!fs.existsSync(DB_PATH)) {
  fs.writeFileSync(DB_PATH, JSON.stringify({ invites: [] }, null, 2));
}

function readDB()        { return JSON.parse(fs.readFileSync(DB_PATH, 'utf8')); }
function writeDB(data)   { fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2)); }

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ── RSVP : enregistrer un invité ──
app.post('/api/rsvp', (req, res) => {
  const { nom, telephone } = req.body;

  if (!nom || !nom.trim())
    return res.status(400).json({ success: false, message: 'Le nom est requis.' });
  if (!telephone || !/^\d{8,}$/.test(telephone))
    return res.status(400).json({ success: false, message: 'Le numéro doit contenir uniquement des chiffres (min. 8).' });

  try {
    const db   = readDB();
    const entry = {
      id:         db.invites.length + 1,
      nom:        nom.trim(),
      telephone:  telephone.trim(),
      created_at: new Date().toISOString()
    };
    db.invites.push(entry);
    writeDB(db);
    console.log(`✅ RSVP #${entry.id} | ${entry.nom} | ${entry.telephone}`);
    res.json({ success: true, message: 'Votre présence a été confirmée !' });
  } catch (err) {
    console.error('Erreur:', err);
    res.status(500).json({ success: false, message: 'Erreur serveur. Veuillez réessayer.' });
  }
});

// ── ADMIN : liste des invités ──
app.get('/api/invites', (req, res) => {
  if (req.query.key !== 'anas-lynda-2025')
    return res.status(403).json({ success: false, message: 'Accès refusé.' });
  const db = readDB();
  const sorted = [...db.invites].reverse();
  res.json({ success: true, count: db.invites.length, data: sorted });
});

// ── PAGE ADMIN HTML ──
app.get('/admin', (req, res) => {
  if (req.query.key !== 'anas-lynda-2025')
    return res.status(403).send('Accès refusé.');
  const db = readDB();
  const rows = [...db.invites].reverse().map(r =>
    `<tr><td>${r.id}</td><td>${r.nom}</td><td>${r.telephone}</td><td>${new Date(r.created_at).toLocaleString('fr-FR')}</td></tr>`
  ).join('');
  res.send(`<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8">
  <title>Invités – Anas & Lynda</title>
  <style>
    body{font-family:Georgia,serif;background:#fdf8f0;color:#2b1d11;padding:40px;}
    h1{color:#c9a84c;margin-bottom:24px;}
    table{border-collapse:collapse;width:100%;max-width:700px;}
    th,td{border:1px solid #e8d48a;padding:10px 16px;text-align:left;}
    th{background:#2b1d11;color:#e8d48a;}
    tr:nth-child(even){background:#fef5e4;}
    .count{margin-bottom:16px;font-style:italic;color:#c9a84c;}
  </style></head><body>
  <h1>🌹 Liste des invités — Anas & Lynda</h1>
  <p class="count">Total confirmé : <strong>${db.invites.length}</strong> personne(s)</p>
  <table><thead><tr><th>#</th><th>Nom</th><th>Téléphone</th><th>Confirmé le</th></tr></thead>
  <tbody>${rows || '<tr><td colspan="4" style="text-align:center;font-style:italic;">Aucune confirmation pour l\'instant.</td></tr>'}</tbody>
  </table></body></html>`);
});

app.listen(PORT, () => {
  console.log(`🌹 Serveur démarré → http://localhost:${PORT}`);
  console.log(`📋 Page admin     → http://localhost:${PORT}/admin?key=anas-lynda-2025`);
});
