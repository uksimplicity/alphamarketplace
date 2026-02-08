// Client-side routing placeholder for future multi-page navigation.
// TODO: Implement router when additional screens are added.
const navLinks = document.querySelectorAll('.bottom-nav a, .category-nav a');

navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    navLinks.forEach((item) => item.classList.remove('active'));
    link.classList.add('active');
  });
});
