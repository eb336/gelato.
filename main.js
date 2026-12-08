const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {

  menuButton.addEventListener("click", function () {

    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");

    menuButton.textContent = isOpen ? "×" : "☰";

    menuButton.setAttribute("aria-expanded", isOpen);

  });

  // Close menu after clicking a link
  const navItems = navLinks.querySelectorAll("a");

  navItems.forEach(function (link) {

    link.addEventListener("click", function () {

      navLinks.classList.remove("open");

      menuButton.textContent = "☰";

      menuButton.setAttribute("aria-expanded", "false");

    });

  });
}