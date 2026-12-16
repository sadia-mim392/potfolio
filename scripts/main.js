document.documentElement.classList.add('js');

const menu = document.querySelector('.menu');
const links = document.getElementById('links');
const setMenu = open => {
  links.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
};
menu.addEventListener('click', () => setMenu(!links.classList.contains('open')));
links.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

const filters = document.querySelectorAll('[data-filter]');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(b => b.setAttribute('aria-pressed', b === button));
  document.querySelectorAll('.card').forEach(card => {
    card.hidden = button.dataset.filter !== 'all' && !card.dataset.tags.split(' ').includes(button.dataset.filter);
  });
}));

const photo = document.getElementById('photo');
const dropPhoto = () => photo.remove();
if (photo.complete && !photo.naturalWidth) dropPhoto();
else photo.addEventListener('error', dropPhoto);

const form = document.getElementById('contact-form');
form.addEventListener('submit', async e => {
  e.preventDefault();
  const note = form.querySelector('.note');
  const button = form.querySelector('button');
  button.disabled = true;
  note.textContent = 'Sending…';
  try {
    const res = await fetch('https://formsubmit.co/ajax/sadiamim392@gmail.com', {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form)
    });
    const result = await res.json();
    if (!res.ok || String(result.success) !== 'true') throw new Error(result.message);
    form.reset();
    note.textContent = 'Thanks, your message has been sent.';
  } catch {
    note.textContent = 'The message could not be sent. Please email sadiamim392@gmail.com.';
  } finally {
    button.disabled = false;
  }
});

document.getElementById('year').textContent = new Date().getFullYear();
