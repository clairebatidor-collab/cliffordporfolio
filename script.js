
// ======================================
// CJ PORTFOLIO - JAVASCRIPT
// ======================================


// 1. TYPING TEXT ANIMATION

const typingElement = document.getElementById("typing-text");

const words = [
    "Mechatronics Student",
    "Creative Artist",
    "Dancer",
    "Singer",
    "Future Innovator"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeAnimation() {
    const currentWord = words[wordIndex];

    if (!deleting) {
        typingElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === currentWord.length) {
            deleting = true;
            setTimeout(typeAnimation, 1300);
            return;
        }
    } else {
        typingElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }
    }

    setTimeout(typeAnimation, deleting ? 55 : 100);
}

typeAnimation();


// 2. MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );
});

navItems.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


// 3. LIGHT AND DARK MODE

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

const savedTheme = localStorage.getItem("cj-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeIcon.textContent = "☀";
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    themeIcon.textContent = isDark ? "☀" : "☾";

    localStorage.setItem("cj-theme", isDark ? "dark" : "light");
});


// 4. SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.12
    }
);

revealElements.forEach(element => {
    revealObserver.observe(element);
});


// 5. ACTIVE NAVIGATION ON SCROLL

const sections = document.querySelectorAll("main section[id]");

function updateActiveNavigation() {
    let currentSection = "home";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 160;

        if (window.scrollY >= sectionTop) {
            currentSection = section.id;
        }
    });

    navItems.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateActiveNavigation);


// 6. BACK TO TOP BUTTON

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// 7. PHOTO GALLERY LIGHTBOX

const galleryItems = document.querySelectorAll(".gallery-item");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxClose = document.getElementById("lightbox-close");

galleryItems.forEach(item => {
    item.addEventListener("click", () => {
        const imagePath = item.getAttribute("data-full");

        lightboxImage.src = imagePath;
        lightbox.classList.add("show");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    });
});

function closeLightbox() {
    lightbox.classList.remove("show");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.src = "";
    document.body.style.overflow = "";
}

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && lightbox.classList.contains("show")) {
        closeLightbox();
    }
});


// 8. CONTACT FORM - EMAIL DRAFT

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const senderName = document.getElementById("sender-name").value.trim();
    const senderEmail = document.getElementById("sender-email").value.trim();
    const senderMessage = document.getElementById("sender-message").value.trim();

    if (!senderName || !senderEmail || !senderMessage) {
        alert("Please complete all fields.");
        return;
    }

    const recipient = "juntillaclifford0@gmail.com";

    const subject = encodeURIComponent(
        `Portfolio Inquiry from ${senderName}`
    );

    const body = encodeURIComponent(
        `Hello CJ,\n\n${senderMessage}\n\nFrom: ${senderName}\nEmail: ${senderEmail}`
    );

    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
});


// 9. AUTOMATIC FOOTER YEAR

document.getElementById("year").textContent = new Date().getFullYear();


// 10. HEADER SHADOW ON SCROLL

const header = document.getElementById("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 30) {
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.06)";
    } else {
        header.style.boxShadow = "none";
    }
});
