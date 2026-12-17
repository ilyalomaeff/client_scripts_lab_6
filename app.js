const form = document.querySelector('form');
const nameInput = document.querySelector('#name');
const commentInput = document.querySelector('#comment');
const error = document.querySelector('#error');
const list = document.querySelector('ol');
const count = document.querySelector('#count');

function updateCount() {
  count.textContent = list.childElementCount;
}

function addComment(name, comment) {
  const item = document.createElement('li');
  const author = document.createElement('strong');
  const text = document.createElement('p');
  const remove = document.createElement('button');

  author.textContent = name;
  text.textContent = comment;
  remove.textContent = 'Удалить';
  remove.addEventListener('click', () => {
    item.remove();
    updateCount();
  });

  item.append(author, text, remove);
  list.append(item);
  updateCount();
}

form.addEventListener('input', () => {
  error.textContent = '';
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const name = nameInput.value.trim();
  const comment = commentInput.value.trim();
  const nameLength = Array.from(name).length;
  const commentLength = Array.from(comment).length;

  if (nameLength < 2 || nameLength > 30) {
    error.textContent = 'Имя должно содержать от 2 до 30 символов.';
    nameInput.focus();
    return;
  }

  if (commentLength < 1 || commentLength > 200) {
    error.textContent = 'Введите комментарий длиной от 1 до 200 символов.';
    commentInput.focus();
    return;
  }

  addComment(name, comment);
  form.reset();
  error.textContent = '';
  nameInput.focus();
});
