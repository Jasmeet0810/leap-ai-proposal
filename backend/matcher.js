const fs = require('fs');
const path = require('path');
const { parseInquiry } = require('./inquiryParser');

const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'knowledgeBase.json')));

function findMatchingSolution(inquiry) {
  const words = parseInquiry(inquiry);
  for (const item of data) {
    if (item.keywords.some(kw => words.includes(kw))) {
      return item;
    }
  }
  return null;
}

module.exports = { findMatchingSolution };
