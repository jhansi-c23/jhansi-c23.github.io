
// ========================================
// JHANSI PORTFOLIO - JAVASCRIPT
// ========================================

// 1. Dark / Light Theme Toggle

const themeBtn = document.getElementById("themeBtn");
const themeIcon = themeBtn.querySelector("i");

function updateThemeIcon() {
    if (document.body.classList.contains("light")) {
        themeIcon.className = "fa-solid fa-moon";
    } else {
        themeIcon.className = "fa-solid fa-sun";
    }
}

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
    document.body.classList.add("light");
}

updateThemeIcon();

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");

    const currentTheme = document.body.classList.contains("light")
        ? "light"
        : "dark";

    localStorage.setItem("portfolio-theme", currentTheme);
    updateThemeIcon();
});


// 2. Mobile Navigation

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const menuIcon = menuToggle.querySelector("i");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuIcon.className = isOpen
        ? "fa-solid fa-xmark"
        : "fa-solid fa-bars";
});

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuIcon.className = "fa-solid fa-bars";
    });
});

// Close mobile menu when clicking outside

document.addEventListener("click", event => {
    if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuIcon.className = "fa-solid fa-bars";
    }
});


// 3. Active Navigation Link

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-link");

const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const currentId = entry.target.id;

            navigationLinks.forEach(link => {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === `#${currentId}`
                );
            });
        }
    });
}, {
    rootMargin: "-35% 0px -55% 0px"
});

sections.forEach(section => {
    sectionObserver.observe(section);
});


// 4. Scroll Reveal Animation

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


// 5. Project Filtering

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        const selectedFilter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        projectCards.forEach(card => {
            const category = card.dataset.category;

            if (
                selectedFilter === "all" ||
                category === selectedFilter
            ) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        });
    });
});


// 6. Back to Top Button

const backToTop = document.getElementById("backToTop");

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


// 7. Automatic Footer Year

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


// 8. Contact Form - Opens Email Application

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const visitorName =
        document.getElementById("visitorName").value.trim();

    const visitorEmail =
        document.getElementById("visitorEmail").value.trim();

    const visitorMessage =
        document.getElementById("visitorMessage").value.trim();

    if (!visitorName || !visitorEmail || !visitorMessage) {
        alert("Please complete all fields.");
        return;
    }

    const subject = encodeURIComponent(
        `Portfolio Contact Message from ${visitorName}`
    );

    const body = encodeURIComponent(
        `Hello Jhansi,\n\n${visitorMessage}\n\nFrom: ${visitorName}\nEmail: ${visitorEmail}`
    );

    const mailtoLink =
        `mailto:jhansichinthaginjala06@gmail.com?subject=${subject}&body=${body}`;

    window.location.href = mailtoLink;
});
