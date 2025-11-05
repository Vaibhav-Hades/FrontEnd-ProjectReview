document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('productForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      alert('✅ Product submitted successfully!');
      form.reset();
    });
  }
});
