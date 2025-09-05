// filepath: c:\Users\msine\Desktop\JavaScript-Basics\Date Methods\index.js
window.onload = function showDate() {
  const dateElement = document.querySelector('.deno');
  const today = new Date();
  dateElement.textContent = 'The time is ' + today.toLocaleDateString();
};

function dateProcessing() {
  const date = new Date();
  const setDate = new Date();
  setDate.setFullYear(2025, 8, 6);

  // Prevent the default form submission behavior
  const form = document.getElementById('registrationForm');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
  });

  const button = document.getElementById('btn');
  // Added event listener to the button
  button.addEventListener('click', function () {
    if (date == setDate) {
      alert('The registration is closed');
    }
    else {
      alert('Your registration is successful');
    }
  })
}
dateProcessing();