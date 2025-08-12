
  document.addEventListener('DOMContentLoaded', () => {
    const slider = document.querySelector('.testimonials-slider');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const scrollAmount = 320;
    const autoplayInterval = 4000; // 4 seconds

    let autoplayId;

    function startAutoplay() {
      autoplayId = setInterval(() => {
        if (slider.scrollLeft + slider.clientWidth >= slider.scrollWidth) {
          // If reached the end, scroll back to start smoothly
          slider.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          slider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
      }, autoplayInterval);
    }

    function stopAutoplay() {
      clearInterval(autoplayId);
    }

    prevBtn.addEventListener('click', () => {
      slider.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      stopAutoplay();
      startAutoplay();
    });

    nextBtn.addEventListener('click', () => {
      slider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      stopAutoplay();
      startAutoplay();
    });

    // Pause autoplay on mouse enter, resume on mouse leave
    slider.addEventListener('mouseenter', stopAutoplay);
    slider.addEventListener('mouseleave', startAutoplay);

    // Start autoplay initially
    startAutoplay();
  });