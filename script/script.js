const toggleBtn = document.getElementById("menu-toggle");
  const menu = document.getElementById("menu");

  toggleBtn.addEventListener("click", () => {
    const isShown = menu.classList.toggle("show");
    toggleBtn.innerHTML = isShown
      ? '<i class="fas fa-times"></i>'
      : '<i class="fas fa-bars"></i>';
    toggleBtn.setAttribute("aria-expanded", isShown);
  });

  // Dropdown toggle on mobile
  document.querySelectorAll('.dropdown > a').forEach(item => {
    item.addEventListener('click', e => {
      // Only toggle if mobile menu is open
      if(window.innerWidth <= 768){
        e.preventDefault(); // prevent link
        item.parentElement.classList.toggle('open');
      }
    });
  });