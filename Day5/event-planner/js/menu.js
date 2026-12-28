
// Mobile Navigation Menu

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("menu-open");

    // For Tailwind pages
    if (navLinks.classList.contains("hidden")) {
        navLinks.classList.remove("hidden");
        navLinks.classList.add("flex");
    } else if (navLinks.classList.contains("flex") &&
               window.innerWidth < 768) {
        navLinks.classList.add("hidden");
        navLinks.classList.remove("flex");
    }

    menuToggle.setAttribute("aria-expanded", isOpen);

});

// Close menu after clicking a navigation link

navLinks.querySelectorAll("a").forEach(function(link) {

    link.addEventListener("click", function() {

        if (window.innerWidth < 768) {

            navLinks.classList.remove("menu-open");
            navLinks.classList.add("hidden");
            navLinks.classList.remove("flex");

            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

});

// Automatically display current year

const yearElements = document.querySelectorAll(".current-year");

yearElements.forEach(function(element) {

    element.textContent = new Date().getFullYear();

});
