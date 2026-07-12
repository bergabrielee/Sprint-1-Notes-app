const NOTES_KEY = 'notes-app.notes';
const THEME_KEY = 'notes-app.theme';

const noteForm = document.getElementById('note-form');
const noteTitleInput = document.getElementById('note-title-input');
const noteInput = document.getElementById('note-input');
const noteList = document.getElementById('note-list');
const themeToggle = document.getElementById('theme-toggle');
const newNoteBtn = document.getElementById('new-note-btn');
const cancelNoteBtn = document.getElementById('cancel-note-btn');

function loadNotes() {
  return JSON.parse(localStorage.getItem(NOTES_KEY) || '[]');
}

function saveNotes(notes) {
  localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
}

function renderNotes() {
  const notes = loadNotes();
  noteList.innerHTML = '';
  notes.forEach((note, index) => {
    const li = document.createElement('li');
    const content = document.createElement('div');
    const title = document.createElement('strong');
    title.textContent = note.title;
    const text = document.createElement('span');
    text.textContent = note.text;
    content.appendChild(title);
    content.appendChild(text);
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '✕';
    deleteBtn.setAttribute('aria-label', 'Delete note');
    deleteBtn.addEventListener('click', () => {
      const updated = loadNotes();
      updated.splice(index, 1);
      saveNotes(updated);
      renderNotes();
    });
    li.appendChild(content);
    li.appendChild(deleteBtn);
    noteList.appendChild(li);
  });
}

function openNoteForm() {
  noteForm.hidden = false;
  newNoteBtn.hidden = true;
  noteTitleInput.focus();
}

function closeNoteForm() {
  noteForm.reset();
  noteForm.hidden = true;
  newNoteBtn.hidden = false;
}

newNoteBtn.addEventListener('click', openNoteForm);
cancelNoteBtn.addEventListener('click', closeNoteForm);

noteForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = noteTitleInput.value.trim();
  const text = noteInput.value.trim();
  if (!title || !text) return;
  const notes = loadNotes();
  notes.push({ title, text });
  saveNotes(notes);
  closeNoteForm();
  renderNotes();
});

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
  themeToggle.textContent = theme === 'dark' ? '☀️ Light mode' : '🌙 Dark mode';
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  const preferred = saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  applyTheme(preferred);
}

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
});

initTheme();
renderNotes();
