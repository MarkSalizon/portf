// Smooth scroll even across different pages
document.querySelectorAll('a[href*="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      const url = this.getAttribute('href');
      const [page, hash] = url.split('#');
  
      if (page && page !== window.location.pathname.split('/').pop()) {
        // Navigate to another page THEN scroll
        e.preventDefault();
        window.location.href = page + '#' + hash;
      }
    });
  });
  
  // When page loads, scroll to the targeted section smoothly
  window.onload = () => {
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth' });
        }, 200);
      }
    }
  };
  