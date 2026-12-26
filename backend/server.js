const path = require('node:path');
const express = require('express');
const { findSolutions } = require('./matcher');
const { buildProposal } = require('./proposalBuilder');

const app = express();
app.use(express.json({ limit: '20kb' }));

app.post('/api/generate', (req, res) => {
  const { inquiry, clientName } = req.body ?? {};
  if (typeof inquiry !== 'string' || !inquiry.trim()) {
    return res.status(400).json({ error: 'Describe what the client needs.' });
  }
  const found = findSolutions(inquiry);
  if (!found.length) {
    return res.status(404).json({
      error: 'Nothing matches yet. Mention an LED wall, a hologram, a kiosk or VR.',
    });
  }
  const name = typeof clientName === 'string' && clientName.trim() ? clientName.trim() : 'Client';
  res.json(buildProposal(name.slice(0, 80), inquiry.trim(), found));
});

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  res.status(error.status ?? 500).json({ error: 'That request could not be read.' });
});
app.use(express.static(path.join(__dirname, '../frontend/dist')));

if (require.main === module) {
  const port = process.env.PORT ?? 5000;
  app.listen(port, () => console.log(`Open http://localhost:${port}`));
}

module.exports = app;
