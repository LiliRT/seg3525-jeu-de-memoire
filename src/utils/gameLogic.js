export function shuffle(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

export function createCards(baseCards, mode, gridSize) {
  const cards = [];

  const groupSize = mode === "trio" ? 3 : 2;
  const groupCount = gridSize / groupSize;

  const selected = baseCards.slice(0, groupCount);

  selected.forEach((item) => {
    for (let i = 0; i < groupSize; i++) {
      cards.push({
        ...item,
        uid: crypto.randomUUID(),
        flipped: false,
        matched: false
      });
    }
  });

  return shuffle(cards);
}

export function checkMatch(selectedCards, mode) {
  if (selectedCards.length === 0) return false;

  const first = selectedCards[0];

  if (mode === "classic") {
    return selectedCards.every(c => c.symbol === first.symbol);
  }

  if (mode === "trio") {
    return (
      selectedCards.length === 3 &&
      selectedCards.every(c => c.symbol === first.symbol)
    );
  }

  return false;
}