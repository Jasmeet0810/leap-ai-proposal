const express = require('express');
const cors = require('cors');
const { findMatchingSolution } = require('./matcher');
const { buildProposal } = require('./proposalBuilder');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/generate', (req, res) => {
  const { inquiry, clientName = "Client" } = req.body;
  const solution = findMatchingSolution(inquiry);

  if (!solution) return res.status(404).send('No matching solution found.');

  const proposal = buildProposal(clientName, inquiry, solution);
  res.send(proposal);
});

app.listen(5000, () => console.log('Server running on http://localhost:5000'));
