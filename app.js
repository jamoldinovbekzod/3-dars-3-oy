const navBtn = document.querySelector(".nav-btn");
const mobileThemeBtn = document.querySelector(".nav-mode");
const mobileMenuBtn = document.querySelector(".nav-menu");
const navLinks = document.querySelector(".nav-menuu");

function toggleTheme() {
    const theme = document.documentElement.getAttribute("data-theme");

    if (theme === "dark") {
        document.documentElement.setAttribute("data-theme", "light");

        if (navBtn) {
            navBtn.querySelector(".theme-icon").src = "./img/nav-mode.png";
            navBtn.setAttribute("aria-label", "Switch to dark mode");
        }
        if (mobileThemeBtn) {
            mobileThemeBtn.querySelector(".theme-icon").src =
                "./img/nav-mode.png";
            mobileThemeBtn.setAttribute("aria-label", "Switch to dark mode");
        }
    } else {
        document.documentElement.setAttribute("data-theme", "dark");

        if (navBtn) {
            navBtn.querySelector(".theme-icon").src = "./img/na-mode.svg";
            navBtn.setAttribute("aria-label", "Switch to light mode");
        }
        if (mobileThemeBtn) {
            mobileThemeBtn.querySelector(".theme-icon").src =
                "./img/na-mode.svg";
            mobileThemeBtn.setAttribute("aria-label", "Switch to light mode");
        }
    }
}

if (navBtn) {
    navBtn.addEventListener("click", toggleTheme);
}
if (mobileThemeBtn) {
    mobileThemeBtn.addEventListener("click", toggleTheme);
}

if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", function () {
        navLinks.classList.toggle("show-menu");
        mobileMenuBtn.setAttribute(
            "aria-expanded",
            navLinks.classList.contains("show-menu").toString(),
        );
    });
}
