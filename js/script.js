
// BACK TO TOP BUTTON

const backToTop = document.getElementById("backToTop");

if (backToTop) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 400) {
            backToTop.style.display = "block";
        } else {
            backToTop.style.display = "none";
        }
    });

    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// CONTACT FORM

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm && formMessage) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        formMessage.textContent =
            "Thank you! Your message has been received.";

        contactForm.reset();
    });
}

// MOBILE MENU

const menuToggle = document.getElementById("menuToggle");
const mainNavigation = document.getElementById("mainNavigation");

if (menuToggle && mainNavigation) {
    menuToggle.addEventListener("click", function () {
        mainNavigation.classList.toggle("active");

        const isOpen = mainNavigation.classList.contains("active");

        menuToggle.textContent = isOpen ? "×" : "☰";
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // CLOSE MENU AFTER CLICKING A LINK

    const navigationLinks = mainNavigation.querySelectorAll("a");

    navigationLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            mainNavigation.classList.remove("active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

// PROJECT CAROUSEL

const projectSlides = document.querySelectorAll(".project-slide");
const currentProject = document.getElementById("currentProject");
const prevProject = document.getElementById("prevProject");
const nextProject = document.getElementById("nextProject");

if (projectSlides.length && currentProject && prevProject && nextProject) {

    let activeProject = 0;

    function showProject(index) {
        projectSlides.forEach(function (slide) {
            slide.classList.remove("active");
        });

        projectSlides[index].classList.add("active");

        currentProject.textContent = String(index + 1).padStart(2, "0");
    }

    nextProject.addEventListener("click", function () {
        activeProject = (activeProject + 1) % projectSlides.length;
        showProject(activeProject);
    });

    prevProject.addEventListener("click", function () {
        activeProject = (activeProject - 1 + projectSlides.length)
            % projectSlides.length;
        showProject(activeProject);
    });

    showProject(activeProject);
}
// About showreel: play only from 13 to 23 seconds

const showreel = document.querySelector(".about-video video");

if (showreel) {
    showreel.addEventListener("loadedmetadata", () => {
        showreel.currentTime = 13;
        showreel.play().catch(error => {
            console.log("Autoplay was blocked:", error);
        });
    });

    showreel.addEventListener("timeupdate", () => {
        if (showreel.currentTime >= 23) {
            showreel.currentTime = 13;
        }
    });
}
// COOKIE BANNER

const cookieBanner = document.getElementById("cookieBanner");
const acceptCookies = document.getElementById("acceptCookies");
const declineCookies = document.getElementById("declineCookies");

// Check saved cookie choice
if (localStorage.getItem("cookieChoice")) {
    cookieBanner.style.display = "none";
}

// Accept cookies
acceptCookies.addEventListener("click", function () {
    localStorage.setItem("cookieChoice", "accepted");
    cookieBanner.style.display = "none";
});

// Decline cookies
declineCookies.addEventListener("click", function () {
    localStorage.setItem("cookieChoice", "declined");
    cookieBanner.style.display = "none";
});