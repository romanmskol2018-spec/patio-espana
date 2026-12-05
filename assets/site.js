const filters = document.querySelector('.filters');
if (filters) {
  const cards = [...document.querySelectorAll('[data-kind]')];
  const buttons = [...filters.querySelectorAll('button')];
  const results = document.querySelector('#results');
  filters.hidden = false;
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const kind = button.dataset.filter;
      for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
      for (const section of document.querySelectorAll('[data-section]')) {
        section.hidden = kind !== 'all' && section.dataset.section !== kind;
      }
      for (const card of cards) {
        card.hidden = kind !== 'all' && card.dataset.kind !== kind;
      }
      results.textContent = 'Количество карточек: ' + cards.filter(card => !card.hidden).length;
    });
  }
}
const menu = document.querySelector('.mobile-menu');
if (menu) {
  document.addEventListener('click', event => {
    if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
}

const topic = document.querySelector('#topic');
if (topic) {
  const advice = [...document.querySelectorAll('[data-topic]')];
  const initialTopic = new URLSearchParams(location.search).get('service');
  if (advice.some(note => note.dataset.topic === initialTopic)) topic.value = initialTopic;
  const showAdvice = () => {
    for (const note of advice) note.hidden = note.dataset.topic !== topic.value;
  };
  showAdvice();
  topic.closest('.topic-choice').hidden = false;
  topic.addEventListener('change', showAdvice);
}
