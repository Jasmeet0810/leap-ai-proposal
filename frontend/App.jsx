import React, { useState } from 'react';
import ProposalPreview from './ProposalPreview';

function App() {
  const [inquiry, setInquiry] = useState('');
  const [proposal, setProposal] = useState('');

  const handleGenerate = async () => {
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ inquiry })
    });
    const data = await res.text();
    setProposal(data);
  };

  return (
    <div>
      <h1>AI Proposal Generator</h1>
      <textarea value={inquiry} onChange={e => setInquiry(e.target.value)} />
      <button onClick={handleGenerate}>Generate Proposal</button>
      <ProposalPreview content={proposal} />
    </div>
  );
}

export default App;
