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

const callbackForm = document.querySelector('.callback-form');
if (callbackForm) {
  const panel = callbackForm.closest('.callback-panel');
  const review = panel.querySelector('.callback-review');
  const clientName = callbackForm.querySelector('#callback-name');
  const phone = callbackForm.querySelector('#callback-phone');
  const subject = callbackForm.querySelector('#callback-topic');
  const draft = review.querySelector('#callback-draft');
  const status = review.querySelector('.callback-status');

  for (const field of [clientName, phone]) {
    field.addEventListener('input', () => field.setCustomValidity(''));
  }

  callbackForm.addEventListener('submit', event => {
    event.preventDefault();
    const nameValue = clientName.value.trim();
    const phoneValue = phone.value.trim();
    const digits = phoneValue.replace(/\D/g, '');
    const validPhone = /^\+?[0-9\s().-]+$/.test(phoneValue) && digits.length >= 7 && digits.length <= 15;
    clientName.setCustomValidity(nameValue ? '' : 'Введите имя.');
    phone.setCustomValidity(validPhone ? '' : 'Укажите номер с кодом страны или города.');
    if (!callbackForm.reportValidity()) return;

    draft.value = [
      'Заявка на консультацию Patio',
      'Имя: ' + nameValue,
      'Телефон: ' + phoneValue,
      'Тема: ' + subject.selectedOptions[0].textContent,
    ].join('\n');
    status.textContent = '';
    callbackForm.hidden = true;
    review.hidden = false;
    review.querySelector('h4').focus();
  });

  review.querySelector('.callback-edit').addEventListener('click', () => {
    draft.value = '';
    review.hidden = true;
    callbackForm.hidden = false;
    clientName.focus();
  });

  review.querySelector('[data-copy-draft]').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(draft.value);
      status.textContent = 'Заявка скопирована.';
    } catch {
      draft.focus();
      draft.select();
      status.textContent = 'Текст выделен. Выберите «Копировать» на устройстве.';
    }
  });

  const selectedGoal = document.querySelector('#relocation-goal');
  selectedGoal?.addEventListener('change', () => { subject.value = selectedGoal.value; });
  callbackForm.hidden = false;
}

const goalSelect = document.getElementById('relocation-goal');
if (goalSelect) {
  const updateGoal = () => {
    const option = goalSelect.selectedOptions[0];
    const card = document.getElementById(option.value);
    const name = card.querySelector('h3').textContent;
    const price = card.querySelector('.price').textContent;
    document.getElementById('goal-result').textContent = name + ' · ' + price + '. ' + option.dataset.step;
  };
  goalSelect.addEventListener('change', updateGoal);
  updateGoal();
}
const topicAction = document.getElementById('topic-action');
if (topicAction && topic) {
  const setNextTopic = () => { topicAction.href = './?service=' + encodeURIComponent(topic.value) + '#callback'; };
  topic.addEventListener('change', setNextTopic);
  setNextTopic();
}
const callbackTopic = document.getElementById('callback-topic');
if (callbackTopic) {
  const initial = new URLSearchParams(location.search).get('service');
  if (Array.from(callbackTopic.options).some(option => option.value === initial)) callbackTopic.value = initial;
}
