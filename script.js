document.addEventListener('DOMContentLoaded', () => {
  // Underline the nav link for the page currently open.
  const here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(link => {
    if (link.getAttribute('href') === here) {
      link.classList.add('active');
    }
  });

  // Fade/slide each dish and the form in, one after another.
  const items = document.querySelectorAll('.reveal');
  items.forEach((item, i) => {
    setTimeout(() => item.classList.add('in'), i * 120);
  });

  // Click a dish photo to see it enlarged; click again to close.
  document.querySelectorAll('.dish-photo').forEach(photo => {
    photo.addEventListener('click', () => {
      photo.classList.toggle('enlarged');
    });
  });
});
