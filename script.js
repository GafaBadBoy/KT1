const form = document.querySelector('#task-form');
const list = document.querySelector('#task-list');
const input = document.querySelector('#task-input');

function updateCounter() {
  const completed = list.querySelectorAll('.done').length;
  document.querySelector('#counter').textContent = list.childElementCount;
  document.querySelector('#done-count').textContent = 'Выполнено: ' + completed;
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const name = input.value.trim();
  if (!name) return;
  const row = document.createElement('li');
  const caption = document.createElement('span');
  caption.textContent = name;
  caption.className = 'task-text';
  caption.tabIndex = 0;
  const remove = document.createElement('button');
  remove.type = 'button';
  remove.textContent = 'Удалить';
  caption.addEventListener('click', () => {
    row.classList.toggle('done');
    updateCounter();
  });
  caption.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      caption.click();
    }
  });
  remove.addEventListener('click', () => {
    row.remove();
    updateCounter();
  });
  row.append(caption, remove);
  list.append(row);
  form.reset();
  input.focus();
  updateCounter();
});
document.querySelector('#theme-btn').addEventListener('click', () => document.body.classList.toggle('dark'));
updateCounter();
