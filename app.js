const pages = [
  'agendaText',
  'todoText',
  'notesText',
  'contactsText'
];

function saveAll() {
  pages.forEach(id => {
    localStorage.setItem(
      id,
      document.getElementById(id).value
    );
  });
}

function loadAll() {
  pages.forEach(id => {
    const element = document.getElementById(id);

    if (element) {
      element.value =
        localStorage.getItem(id) || '';
    }
  });
}

function showSection(name) {

  ['agenda','todo','notes','contacts']
  .forEach(section => {
    document
      .getElementById(section)
      .classList
      .add('hidden');
  });

  document
    .getElementById(name)
    .classList
    .remove('hidden');
}

window.addEventListener('load', () => {

  loadAll();

  pages.forEach(id => {

    const element =
      document.getElementById(id);

    if (element) {
      element.addEventListener(
        'input',
        saveAll
      );
    }

  });

});
