const punycode = require('punycode/');

const CAN = [
  'Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu',
  'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'
];

const CHI = [
  'Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ',
  'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'
];

// Generate all 60 Can Chi combinations
function getAllCombinations() {
  const combos = [];
  for (let i = 0; i < 60; i++) {
    const can = CAN[i % 10];
    const chi = CHI[i % 12];
    combos.push({ index: i, canName: can, chiName: chi });
  }
  return combos;
}

// Create subdomain from Can Chi names
function toSubdomain(canName, chiName) {
  const unicode = `${canName.toLowerCase()}-${chiName.toLowerCase()}`;
  const ascii = punycode.toASCII(unicode);
  return { unicode, ascii };
}

// Pick a random unused combination
function pickRandom(usedCombinations) {
  const all = getAllCombinations();
  const usedSet = new Set(usedCombinations.map(c => `${c.canName}-${c.chiName}`));
  const available = all.filter(c => !usedSet.has(`${c.canName}-${c.chiName}`));

  if (available.length === 0) return null;

  const pick = available[Math.floor(Math.random() * available.length)];
  return pick;
}

module.exports = { CAN, CHI, getAllCombinations, toSubdomain, pickRandom };
