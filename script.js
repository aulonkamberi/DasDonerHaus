let currentLang = 'sq';

function setLang(lang, btn) {
  currentLang = lang;

  document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  applyLang();
}

function applyLang() {
  document.querySelectorAll('[data-' + currentLang + ']').forEach(el => {
    el.textContent = el.getAttribute('data-' + currentLang);
  });
}

function showSection(id, btn) {
  // hide all
  document.querySelectorAll('.menu-section').forEach(sec => {
    sec.classList.remove('visible');
  });

  // remove active tabs
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.classList.remove('active');
  });

  // show selected
  document.getElementById(id).classList.add('visible');

  // active button
  btn.classList.add('active');
}

// default load
document.addEventListener("DOMContentLoaded", () => {
  showSection('DONERAT', document.querySelector('.nav-tab'));
});