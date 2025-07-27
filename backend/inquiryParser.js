function parseInquiry(text) {
  return text.toLowerCase().match(/\b(\w+)\b/g) || [];
}

module.exports = { parseInquiry };
