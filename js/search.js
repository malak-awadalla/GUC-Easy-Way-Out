// Home page: search box and category filters.
const search = document.querySelector('.search input');
const tabs = document.querySelectorAll('.tabs button');
const cards = document.querySelectorAll('.bento .card');
const noMatch = document.querySelector('.no-match');
let group = 'all';

function update() {
  const query = search.value.trim().toLowerCase();
  let shown = 0;
  cards.forEach((card) => {
    const inGroup = group === 'all' || card.dataset.group === group;
    card.hidden = !(inGroup && card.dataset.words.includes(query));
    if (!card.hidden) shown++;
  });
  noMatch.hidden = shown > 0;
}

search.addEventListener('input', update);
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    group = tab.dataset.group;
    tabs.forEach((t) => t.setAttribute('aria-pressed', String(t === tab)));
    update();
  });
});
update(); // the browser may restore typed text after going back
