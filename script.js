const menuToggle = document.querySelector(".menu-toggle");
const navbarLinks = document.querySelector(".navbar-links");
const navbar = document.querySelector(".navbar");

// Funktion som stänger menyn
function closeMenu() {
    navbarLinks.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Öppna meny");
}

// Öppna och stäng menyn med knappen
menuToggle.addEventListener("click", function () {
    navbarLinks.classList.toggle("open");

    const isOpen = navbarLinks.classList.contains("open");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Stäng meny" : "Öppna meny"
    );
});

// Stäng menyn när man klickar utanför sidhuvudet
document.addEventListener("click", function (event) {
    if (!navbar.contains(event.target)) {
        closeMenu();
    }
});

// Stäng menyn när man klickar på en länk
navbarLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        closeMenu();
    });
});

// Stäng menyn när skärmen blir bredare än 850 px
window.addEventListener("resize", function () {
    if (window.innerWidth > 850) {
        closeMenu();
    }
});

// Stäng menyn när skärmen blir mindre än 850 px
window.addEventListener("resize", function () {
    if (window.innerWidth < 850) {
        closeMenu();
    }
});

// Stäng menyn med Escape
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeMenu();
    }
});

