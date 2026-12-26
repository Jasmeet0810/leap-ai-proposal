const solutions = require('./knowledgeBase.json');

const plain = (text) => ` ${String(text).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()} `;

/** Every solution the request mentions, best match first. */
function findSolutions(inquiry) {
  const text = plain(inquiry);
  return solutions
    .map((item) => ({
      item,
      score: item.keywords.filter((word) => text.includes(` ${word} `) || text.includes(` ${word}s `)).length,
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ item }) => item);
}

module.exports = { findSolutions };
