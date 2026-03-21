// Initialize AOS (Animate on Scroll) library
AOS.init({ duration: 800, once: true, offset: 50 });

// Initialize Typed.js for the hero section tagline
var typed = new Typed('#typed-text', {
    strings: ["Data Scientist", "Data Analyst","AI Enthusiast","Backend Engineer"],
    typeSpeed: 70,
    backSpeed: 50,
    loop: true
});

window.addEventListener('mousemove', e => {
    document.body.style.setProperty('--mouse-x', `${e.clientX}px`);
    document.body.style.setProperty('--mouse-y', `${e.clientY}px`);
});

// Initialize Swiper for the certifications carousel
var certificationsSwiper = new Swiper('.certs-carousel .swiper', {
    loop: true,
    slidesPerView: 1,
    centeredSlides: true,
    spaceBetween: 30,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    navigation: {
        nextEl: '.certs-carousel .swiper-button-next',
        prevEl: '.certs-carousel .swiper-button-prev',
    },
});

// Initialize Swiper for Technical Skills
var techSkillsSwiper = new Swiper('.skills-swiper', {
    loop: true,
    slidesPerView: 'auto',
    spaceBetween: 20,
    speed: 5000,
    autoplay: {
        delay: 0,
        disableOnInteraction: false,
    },
    freeMode: true,
    mousewheel: {
        invert: true,
    },
});

// Adjust hero section padding to account for the fixed header height
function adjustHeroPadding() {
    const header = document.getElementById('header');
    const hero = document.getElementById('hero');
    const shadowBuffer = 15;
    if (header && hero) {
        const headerHeight = header.offsetHeight;
        hero.style.paddingTop = `${headerHeight + shadowBuffer}px`;
    }
}
window.addEventListener('load', adjustHeroPadding);
window.addEventListener('resize', adjustHeroPadding);

// Add 3D tilt and glow effect to the internship card
const card = document.getElementById('internship-card');
if (card) {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
}

window.addEventListener('load', () => {
    tsParticles.load({
        id: "tsparticles",
        options: {
            fpsLimit: 60,
            interactivity: {
                events: {
                    onHover: {
                        enable: true,
                        mode: "repulse",
                    },
                },
                modes: {
                    repulse: {
                        distance: 80,
                        duration: 0.4,
                    },
                },
            },
            particles: {
                color: {
                    value: "#64ffda",
                },
                links: {
                    color: "#8892b0",
                    distance: 150,
                    enable: true,
                    opacity: 0.2,
                    width: 1,
                },
                move: {
                    direction: "none",
                    enable: true,
                    outModes: {
                        default: "bounce",
                    },
                    random: false,
                    speed: 1,
                    straight: false,
                },
                number: {
                    density: {
                        enable: true,
                    },
                    value: 80,
                },
                opacity: {
                    value: 0.3,
                },
                shape: {
                    type: "circle",
                },
                size: {
                    value: { min: 1, max: 3 },
                },
            },
            detectRetina: true,
        },
    });
});
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.querySelector(".nav");
const closeMenu = document.getElementById("close-menu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");

    menuToggle.innerHTML = navMenu.classList.contains("active")
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
});

// CLOSE MENU
closeMenu.addEventListener("click", () => {
    navMenu.classList.remove("active");
    menuToggle.style.display = "block";  // ✅ show hamburger
});
const container = document.getElementById("projectsContainer");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

function getScrollAmount() {
    return container.clientWidth * 0.8; // 🔥 scroll almost full screen
}

nextBtn.addEventListener("click", () => {
    container.scrollBy({ left: getScrollAmount(), behavior: "smooth" });
});

prevBtn.addEventListener("click", () => {
    container.scrollBy({ left: -getScrollAmount(), behavior: "smooth" });
});
