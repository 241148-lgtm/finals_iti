const cartCount = document.getElementById('cartCount');
const addButtons = document.querySelectorAll('.add-button');
const searchInput = document.getElementById('searchInput');
const bookCards = document.querySelectorAll('.book-card');
const contactForm = document.getElementById('contactForm');
const formResponse = document.getElementById('formResponse');

let cartTotal = 0;

function updateCartDisplay() {
  cartCount.textContent = cartTotal;
}

addButtons.forEach((button) => {
  button.addEventListener('click', () => {
    cartTotal += 1;
    updateCartDisplay();
    button.textContent = 'Added';
    button.disabled = true;
    button.style.background = '#7d3f19';
  });
});

searchInput.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase();

  bookCards.forEach((card) => {
    const title = card.dataset.title.toLowerCase();
    const author = card.dataset.author.toLowerCase();
    const matches = title.includes(query) || author.includes(query);
    card.style.display = matches ? 'grid' : 'none';
  });
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();

  if (!name || !email) {
    formResponse.textContent = 'Please enter both your name and email.';
    formResponse.style.color = '#dc2626';
    return;
  }

  formResponse.textContent = `Thanks, ${name}! Your request is on the way. We will reply at ${email}.`;
  formResponse.style.color = '#2c5a1c';
  contactForm.reset();
});
