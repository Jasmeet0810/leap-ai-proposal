import { useState } from 'react';
import Proposal from './Proposal.jsx';

export default function App() {
  const [clientName, setClientName] = useState('');
  const [inquiry, setInquiry] = useState('');
  const [proposal, setProposal] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function generate(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ clientName, inquiry }),
      });
      const data = await response.json();
      setProposal(response.ok ? data : null);
      if (!response.ok) setError(data.error);
    } catch {
      setProposal(null);
      setError('The server did not answer. Try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <form onSubmit={generate}>
        <h1>From request to proposal</h1>
        <label htmlFor="client">Client name</label>
        <input id="client" value={clientName} maxLength={80} onChange={(e) => setClientName(e.target.value)} />
        <label htmlFor="inquiry">What do they need?</label>
        <textarea
          id="inquiry"
          rows={5}
          value={inquiry}
          placeholder="An LED wall and a hologram for a product launch"
          onChange={(e) => setInquiry(e.target.value)}
        />
        <button disabled={busy}>{busy ? 'Writing…' : 'Write proposal'}</button>
        <p role="alert">{error}</p>
      </form>
      {proposal && <Proposal {...proposal} />}
    </main>
  );
}
