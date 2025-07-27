function buildProposal(clientName, inquiry, solution) {
  return `
# Proposal for ${clientName}

## Solution: ${solution.solution}

### Hardware:
${solution.hardware.join(', ')}

### Software:
${solution.software.join(', ')}

### Services:
${solution.services.join(', ')}

### Total Estimated Price: $${solution.basePrice}

---

_This proposal was auto-generated based on the inquiry: "${inquiry}"_
`;
}

module.exports = { buildProposal };
