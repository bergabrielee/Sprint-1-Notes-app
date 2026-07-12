const NOTES_KEY = 'notes-app.notes';
const THEME_KEY = 'notes-app.theme';

const noteForm = document.getElementById('note-form');
const noteInput = document.getElementById('note-input');
const noteList = document.getElementById('note-list');
const themeToggle = document.getElementById('theme-toggle');
const noteTitleInput = document.getElementById('note-title-input');
const noteInput = document.getElementById('note-input');
const noteList = document.getElementById('note-list');
const themeToggle = document.getElementById('theme-toggle');
const newNoteBtn = document.getElementById('new-note-btn');
const cancelNoteBtn = document.getElementById('cancel-note-btn');
const searchInput = document.getElementById('search-input');

function loadNotes() {
  return JSON.parse(localStorage.getItem(NOTES_KEY) || '[]');
}

function saveNotes(notes) {
  localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
}

function renderNotes() {
  const notes = loadNotes();
  noteList.innerHTML = '';
  notes.forEach((text, index) => {
    const li = document.createElement('li');
    const span = document.createElement('span');
    span.textContent = text;
const expandedNotes = new Set();
let editingNoteIndex = null;

function renderNotes() {
  const notes = loadNotes();
  noteList.innerHTML = '';

  if (notes.length === 0) {
    const emptyState = document.createElement('li');
    emptyState.className = 'empty-state';
    emptyState.textContent = 'No tasks yet. Add your first one above.';
    noteList.appendChild(emptyState);
    return;
  }

  const query = searchInput.value.trim().toLowerCase();
  const visibleNotes = query
    ? notes
        .map((note, index) => ({ note, index }))
        .filter(({ note }) => note.title.toLowerCase().includes(query) || note.text.toLowerCase().includes(query))
    : notes.map((note, index) => ({ note, index }));

  if (visibleNotes.length === 0) {
    const emptyState = document.createElement('li');
    emptyState.className = 'empty-state';
    emptyState.textContent = 'No notes match your search.';
    noteList.appendChild(emptyState);
    return;
  }

  visibleNotes.forEach(({ note, index }) => {
    const li = document.createElement('li');
    li.className = 'note-item';
    li.setAttribute('aria-expanded', String(expandedNotes.has(index)));
    li.addEventListener('click', (e) => {
      if (e.target.closest('button, input, textarea')) return;
      if (expandedNotes.has(index)) {
        expandedNotes.delete(index);
        editingNoteIndex = null;
      } else {
        expandedNotes.add(index);
      }
      renderNotes();
    });
    const content = document.createElement('div');

    const title = document.createElement('strong');
    title.className = 'note-title';
    title.textContent = note.title;
    content.appendChild(title);

    if (expandedNotes.has(index)) {
      if (editingNoteIndex === index) {
        const editTitleInput = document.createElement('input');
        editTitleInput.type = 'text';
        editTitleInput.value = note.title;
        const editTextInput = document.createElement('textarea');
        editTextInput.value = note.text;
        const saveBtn = document.createElement('button');
        saveBtn.type = 'button';
        saveBtn.textContent = 'Save';
        saveBtn.addEventListener('click', () => {
          const newTitle = editTitleInput.value.trim();
          const newText = editTextInput.value.trim();
          if (!newTitle || !newText) return;
          const updated = loadNotes();
          updated[index] = { title: newTitle, text: newText };
          saveNotes(updated);
          editingNoteIndex = null;
          renderNotes();
        });
        const cancelBtn = document.createElement('button');
        cancelBtn.type = 'button';
        cancelBtn.textContent = 'Cancel';
        cancelBtn.addEventListener('click', () => {
          editingNoteIndex = null;
          renderNotes();
        });
        const editActions = document.createElement('div');
        editActions.className = 'form-actions';
        editActions.appendChild(saveBtn);
        editActions.appendChild(cancelBtn);
        content.appendChild(editTitleInput);
        content.appendChild(editTextInput);
        content.appendChild(editActions);
      } else {
        const text = document.createElement('span');
        text.textContent = note.text;
        const editBtn = document.createElement('button');
        editBtn.type = 'button';
        editBtn.className = 'note-edit-btn';
        editBtn.textContent = 'Edit';
        editBtn.addEventListener('click', () => {
          editingNoteIndex = index;
          renderNotes();
        });
        content.appendChild(text);
        content.appendChild(editBtn);
      }
    }

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'note-delete-btn';
    deleteBtn.textContent = '✕';
    deleteBtn.setAttribute('aria-label', 'Delete note');
    deleteBtn.addEventListener('click', () => {
      const updated = loadNotes();
      updated.splice(index, 1);
      saveNotes(updated);
      renderNotes();
    });
    li.appendChild(span);
      expandedNotes.delete(index);
      editingNoteIndex = null;
      renderNotes();
    });
    li.appendChild(content);
    li.appendChild(deleteBtn);
    noteList.appendChild(li);
  });
}

noteForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = noteInput.value.trim();
  if (!text) return;
  const notes = loadNotes();
  notes.push(text);
  saveNotes(notes);
  noteInput.value = '';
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
searchInput.addEventListener('input', renderNotes);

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
  const icon = theme === 'dark' ? '☀️' : '🌙';
  const label = theme === 'dark' ? 'Light mode' : 'Dark mode';
  themeToggle.innerHTML = `<span class="theme-toggle-icon">${icon}</span><span class="theme-toggle-label">${label}</span>`;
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
