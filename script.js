const ranks = ["6", "7", "8", "9", "10", "J", "Q", "K", "A"];
const suits = ["♠", "♥", "♦", "♣"];

const deckEl = document.getElementById('deck');

function createCard(rank, suit) {
  const card = document.createElement('button');
  card.className = 'card';
  card.type = 'button';
  card.setAttribute('aria-label', `${rank} ${suit} (перевернути)`);

  const back = document.createElement('div');
  back.className = 'face back';

  const front = document.createElement('div');
  front.className = 'face front';
  front.dataset.suit = suit;

  const tl = document.createElement('div');
  tl.className = 'corner corner--tl';
  tl.innerHTML = `<span class="rank">${rank}</span><span class="suit">${suit}</span>`;

  const center = document.createElement('div');
  center.className = 'center';
  center.innerHTML = `<span class="suit" aria-hidden="true">${suit}</span>`;

  const br = document.createElement('div');
  br.className = 'corner corner--br';
  br.innerHTML = `<span class="rank">${rank}</span><span class="suit">${suit}</span>`;

  front.appendChild(tl);
  front.appendChild(center);
  front.appendChild(br);

  card.appendChild(back);
  card.appendChild(front);

  return card;
}

const cards = [];
for (const suit of suits) {
  for (const rank of ranks) {
    cards.push(createCard(rank, suit));
  }
}
cards.forEach(c => deckEl.appendChild(c));