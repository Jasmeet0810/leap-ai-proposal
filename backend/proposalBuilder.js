/** The numbers live here, on the server, so the page only shows them. */
function buildProposal(clientName, inquiry, solutions) {
  return {
    clientName,
    inquiry,
    solutions: solutions.map(({ keywords, ...rest }) => rest),
    total: solutions.reduce((sum, item) => sum + item.basePrice, 0),
  };
}

module.exports = { buildProposal };
