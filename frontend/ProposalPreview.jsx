import React from 'react';

function ProposalPreview({ content }) {
  return (
    <div>
      <h2>Generated Proposal</h2>
      <pre>{content}</pre>
    </div>
  );
}

export default ProposalPreview;
