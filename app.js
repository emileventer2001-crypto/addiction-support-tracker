const checkinForm = document.getElementById('checkin-form');
const moodInput = document.getElementById('mood');
const triggerInput = document.getElementById('trigger');
const goalInput = document.getElementById('goal');
const winInput = document.getElementById('win');
const progressEntries = document.getElementById('progress-entries');
const contactName = document.getElementById('contact-name');
const contactInfo = document.getElementById('contact-info');
const addContactButton = document.getElementById('add-contact');
const contactList = document.getElementById('contact-list');

const ENTRY_KEY = 'af_entries';
const CONTACT_KEY = 'af_contacts';

function loadEntries() {
  const saved = localStorage.getItem(ENTRY_KEY);
  return saved ? JSON.parse(saved) : [];
}

function loadContacts() {
  const saved = localStorage.getItem(CONTACT_KEY);
  return saved ? JSON.parse(saved) : [];
}

function saveEntries(entries) {
  localStorage.setItem(ENTRY_KEY, JSON.stringify(entries));
}

function saveContacts(contacts) {
  localStorage.setItem(CONTACT_KEY, JSON.stringify(contacts));
}

function renderProgress() {
  const entries = loadEntries();
  progressEntries.innerHTML = '';

  if (entries.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty';
    empty.textContent = 'No check-ins yet. Add one above.';
    progressEntries.appendChild(empty);
    return;
  }

  entries.slice().reverse().forEach((entry) => {
    const card = document.createElement('div');
    card.className = 'progress-card';

    const title = document.createElement('h3');
    title.textContent = `${entry.date} — ${entry.mood}`;
    card.appendChild(title);

    const goal = document.createElement('p');
    goal.textContent = `Goal: ${entry.goal || 'No goal added'}.`;
    card.appendChild(goal);

    const trigger = document.createElement('p');
    trigger.textContent = `Trigger: ${entry.trigger || 'Not specified'}`;
    card.appendChild(trigger);

    const win = document.createElement('p');
    win.textContent = `Win: ${entry.win || 'No win noted'}`;
    card.appendChild(win);

    progressEntries.appendChild(card);
  });
}

function renderContacts() {
  const contacts = loadContacts();
  contactList.innerHTML = '';

  if (contacts.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'empty';
    empty.textContent = 'Add a trusted support contact to reach out when needed.';
    contactList.appendChild(empty);
    return;
  }

  contacts.forEach((contact, index) => {
    const item = document.createElement('li');
    item.textContent = `${contact.name}: ${contact.info}`;
    item.addEventListener('click', () => removeContact(index));
    contactList.appendChild(item);
  });
}

function addContact() {
  const name = contactName.value.trim();
  const info = contactInfo.value.trim();
  if (!name || !info) return;

  const contacts = loadContacts();
  contacts.push({ name, info });
  saveContacts(contacts);
  contactName.value = '';
  contactInfo.value = '';
  renderContacts();
}

function removeContact(index) {
  const contacts = loadContacts();
  contacts.splice(index, 1);
  saveContacts(contacts);
  renderContacts();
}

function submitCheckin(event) {
  event.preventDefault();
  const mood = moodInput.value;
  const trigger = triggerInput.value.trim();
  const goal = goalInput.value.trim();
  const win = winInput.value.trim();

  if (!mood) return;

  const entries = loadEntries();
  entries.push({
    date: new Date().toLocaleDateString(),
    mood,
    trigger,
    goal,
    win,
  });

  saveEntries(entries);
  checkinForm.reset();
  renderProgress();
}

checkinForm.addEventListener('submit', submitCheckin);
addContactButton.addEventListener('click', addContact);

renderProgress();
renderContacts();
