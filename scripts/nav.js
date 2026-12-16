// Nav: Menu changes color after scrolling, and the Menu button opens the links on phones

const mainNav = document.getElementById("main-nav");
const menuButton = document.getElementById("menu-button");

// Solid navy menu after the user scrolls down a little
function checkScroll()
{
    if (window.scrollY > 40)
    {
        mainNav.classList.add("scrolled");
    }
    else
    {
        mainNav.classList.remove("scrolled");
    }
}

// Open or close the links on small screens
function toggleMenu()
{
    const isOpen = mainNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
    menuButton.innerHTML = isOpen ? "Close" : "Menu";
}

window.addEventListener("scroll", checkScroll);
menuButton.addEventListener("click", toggleMenu);
checkScroll();
