const classNames = {
  TODO_ITEM: 'todo-container',
  TODO_CHECKBOX: 'todo-checkbox',
  TODO_TEXT: 'todo-text',
  TODO_DELETE: 'todo-delete',
}

const list = document.getElementById('todo-list')
const itemCountSpan = document.getElementById('item-count')
const uncheckedCountSpan = document.getElementById('unchecked-count')

// Оновлює лічильники в шапці
function updateCounts() {
  const allItems = list.querySelectorAll(`.${classNames.TODO_CHECKBOX}`)
  const uncheckedItems = list.querySelectorAll(`.${classNames.TODO_CHECKBOX}:not(:checked)`)
  itemCountSpan.textContent = allItems.length
  uncheckedCountSpan.textContent = uncheckedItems.length
}

// Видаляє один TODO-елемент
function deleteTodo(todoItem) {
  list.removeChild(todoItem)
  updateCounts()
}

// Додає новий TODO
function newTodo() {
  const text = prompt('Введіть текст нового TODO:')

  // Якщо користувач скасував або не ввів текст — нічого не робимо
  if (text === null || text.trim() === '') return

  // Створюємо елемент списку
  const li = document.createElement('li')
  li.classList.add(classNames.TODO_ITEM)

  // Чекбокс
  const checkbox = document.createElement('input')
  checkbox.type = 'checkbox'
  checkbox.classList.add(classNames.TODO_CHECKBOX)
  checkbox.addEventListener('change', updateCounts)

  // Текст завдання
  const span = document.createElement('span')
  span.classList.add(classNames.TODO_TEXT)
  span.textContent = text.trim()

  // Кнопка видалення
  const deleteBtn = document.createElement('button')
  deleteBtn.classList.add(classNames.TODO_DELETE)
  deleteBtn.textContent = 'Delete'
  deleteBtn.addEventListener('click', () => deleteTodo(li))

  // Збираємо елемент
  li.appendChild(checkbox)
  li.appendChild(span)
  li.appendChild(deleteBtn)

  list.appendChild(li)
  updateCounts()
}

