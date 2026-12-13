//code for buttons that reveal crew on missions
var buttons = document.querySelectorAll('.toggle-btn');

for (var i = 0; i < buttons.length; i++) {
  var crew = buttons[i].nextElementSibling;
  crew.classList.add('hidden');
  buttons[i].addEventListener('click', toggleCrew);
}

// Runs every time a button is clicked
function toggleCrew(event) {
  var button = event.currentTarget;
  var crew = button.nextElementSibling;

  crew.classList.toggle('hidden');

  if (crew.classList.contains('hidden')) {
    button.textContent = 'Show crew';
    button.setAttribute('aria-expanded', 'false');
  } else {
    button.textContent = 'Hide crew';
    button.setAttribute('aria-expanded', 'true');
  }
}