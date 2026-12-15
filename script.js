// Smooth animation when page loads
window.addEventListener("load", () => {
  document.body.style.opacity = "1";
});

// Fade-in effect
document.body.style.opacity = "0";
document.body.style.transition = "opacity 1s ease";

// Active menu on click
const links = document.querySelectorAll(".navbar a");

links.forEach(link => {
  link.addEventListener("click", function () {
    links.forEach(item => item.classList.remove("active"));
    this.classList.add("active");
  });
});

// Welcome message
setTimeout(() => {
  console.log("Welcome to MD Atik Hossan Apple's Portfolio");
}, 1000);
const topBtn = document.getElementById("topBtn");

window.onscroll = function () {
    if (document.documentElement.scrollTop > 200) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
};

topBtn.onclick = function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
};
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){
        themeBtn.innerHTML='<i class="fas fa-sun"></i>';
    }else{
        themeBtn.innerHTML='<i class="fas fa-moon"></i>';
    }
});
 menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".navbar ul");

menuToggle.addEventListener("click", () => {
    navMenu.clconstassList.toggle("active");
});

// PREMIUM GALLERY LIGHTBOX

const galleryImages = document.querySelectorAll(".gallery-item img");
const imageLightbox = document.getElementById("imageLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

galleryImages.forEach((img) => {
    img.addEventListener("click", () => {
        lightboxImage.src = img.src;
        imageLightbox.classList.add("active");
    });
});

closeLightbox.addEventListener("click", () => {
    imageLightbox.classList.remove("active");
});

imageLightbox.addEventListener("click", (event) => {
    if (event.target === imageLightbox) {
        imageLightbox.classList.remove("active");
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        imageLightbox.classList.remove("active");
    }
});

// PREMIUM TYPING ANIMATION

const typingElement = document.getElementById("typing");

const typingWords = [
    "Creative Content Creator",
    "Photography Lover",
    "Project Management Enthusiast",
    "Web Design Learner"
];

let typingWordIndex = 0;
let typingCharIndex = 0;
let typingDeleting = false;

function premiumTypingEffect() {
    const currentWord = typingWords[typingWordIndex];

    typingElement.textContent = typingDeleting
        ? currentWord.substring(0, typingCharIndex--)
        : currentWord.substring(0, typingCharIndex++);

    if (!typingDeleting && typingCharIndex > currentWord.length) {
        typingDeleting = true;
        setTimeout(premiumTypingEffect, 1200);
        return;
    }

    if (typingDeleting && typingCharIndex < 0) {
        typingDeleting = false;
        typingWordIndex =
            (typingWordIndex + 1) % typingWords.length;
        typingCharIndex = 0;
    }

    setTimeout(premiumTypingEffect, typingDeleting ? 50 : 100);
}

if (typingElement) {
    premiumTypingEffect();
}

// PREMIUM GOLD CURSOR

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const goldCursor = document.createElement("div");

    goldCursor.className = "gold-cursor";
    document.body.appendChild(goldCursor);

    document.addEventListener("mousemove", (event) => {
        goldCursor.style.left = event.clientX + "px";
        goldCursor.style.top = event.clientY + "px";
    });
}

// PREMIUM SCROLL REVEAL

const revealElements = document.querySelectorAll(
    "section, .skill-card, .project-card, .certificate-card, .gallery-item"
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
});

// PREMIUM SKILLS ANIMATION

const skillBars = document.querySelectorAll(".progress-bar");

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const bar = entry.target;

            if (bar.classList.contains("pm")) {
                bar.style.width = "95%";
            } else if (bar.classList.contains("edit")) {
                bar.style.width = "85%";
            } else if (bar.classList.contains("farm")) {
                bar.style.width = "90%";
            } else if (bar.classList.contains("leader")) {
                bar.style.width = "88%";
            }

            skillObserver.unobserve(bar);
        }
    });
}, { threshold: 0.5 });

skillBars.forEach((bar) => {
    skillObserver.observe(bar);
});

// PREMIUM STATISTICS COUNTER

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = Number(counter.dataset.target);
            const duration = 1500;
            const startTime = performance.now();

            function updateCounter(currentTime) {
                const progress = Math.min(
                    (currentTime - startTime) / duration, 1
                );

                counter.textContent = Math.floor(target * progress);

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                }
            }

            requestAnimationFrame(updateCounter);
            counterObserver.unobserve(counter);
        }
    });
}, { threshold: 0.5 });

counters.forEach((counter) => {
    counterObserver.observe(counter);
});

// PREMIUM BACK TO TOP BUTTON

const topButton = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        topButton.classList.add("show");
    } else {
        topButton.classList.remove("show");
    }
});

topButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// PREMIUM WHATSAPP CONTACT FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("contactName").value;
    const email = document.getElementById("contactEmail").value;
    const message = document.getElementById("contactMessage").value;

    const whatsappMessage =
        "Hello! I am " + name +
        "\nEmail: " + email +
        "\nMessage: " + message;

    const whatsappURL =
        "https://wa.me/8801350572124?text=" +
        encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, "_blank");
});

// MOBILE MENU FIX

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".navbar ul");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("active");

        const icon = menuToggle.querySelector("i");

        if (navMenu.classList.contains("active")) {
            icon.className = "fas fa-times";
        } else {
            icon.className = "fas fa-bars";
        }
    });

    navMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
            menuToggle.querySelector("i").className = "fas fa-bars";
        });
    });
}
function showGallery(button, filter) {
    document.querySelectorAll('.gallery-filter').forEach(btn => {
        btn.classList.remove('active');
    });

    button.classList.add('active');

    document.querySelectorAll('.gallery-item').forEach(item => {
        const show = filter === 'all' || item.classList.contains(filter);
        item.classList.toggle('show-photo', show);
    });
}

document.addEventListener('DOMContentLoaded', function () {
    const firstButton = document.querySelector('.gallery-filter');
    if (firstButton) {
        showGallery(firstButton, 'all');
    }
});

