document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll('.counter-number');
  const options = {
    threshold: 0.5
  };

  function runCounter(counter) {
    const target = +counter.getAttribute('data-target');
    let count = 0;
    const increment = target / 200; // adjust speed here
    function updateCount() {
      count += increment;
      if (count < target) {
        counter.textContent = Math.ceil(count);
        requestAnimationFrame(updateCount);
      } else {
        counter.textContent = target;
      }
    }
    updateCount();
  }

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if(entry.isIntersecting) {
        runCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, options);

  counters.forEach(counter => {
    observer.observe(counter);
  });
});