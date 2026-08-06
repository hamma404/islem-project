window.addEventListener("load", function () {
    const loader = document.getElementById("loader");
    loader.style.opacity = "0";

    setTimeout(() => {
        loader.style.display = "none";
    }, 600);
});

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

if (topBtn) {
    topBtn.onclick = function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };
}

const header = document.querySelector("header");

window.addEventListener("scroll", function () {
    if (!header) return;

    if (window.scrollY > 50) {
        header.style.boxShadow = "0 8px 30px rgba(0,0,0,.15)";
        header.style.background = "rgba(255,255,255,.95)";
    } else {
        header.style.boxShadow = "none";
        header.style.background = "rgba(255,255,255,.85)";
    }
});

const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        alert("Merci ! Votre message a été envoyé avec succès.");
        form.reset();
    });
}

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});

document.querySelectorAll("section").forEach(section => {
    section.classList.add("fade");
    observer.observe(section);
});

const counters = document.querySelectorAll(".stats h2");

let started = false;

window.addEventListener("scroll", function () {
    const stats = document.querySelector(".stats");

    if (!stats) return;

    if (window.scrollY >= stats.offsetTop - 400 && !started) {
        started = true;

        counters.forEach(counter => {
            const target = parseInt(counter.innerText);
            let count = 0;
            const speed = target / 100;

            const update = () => {
                count += speed;

                if (count < target) {
                    counter.innerText = Math.floor(count);
                    requestAnimationFrame(update);
                } else {
                    counter.innerText = target + "+";
                }
            };

            update();
        });
    }
});

const galleryImages = document.querySelectorAll(".gallery img");

galleryImages.forEach(img => {
    img.addEventListener("click", function () {
        const overlay = document.createElement("div");

        overlay.style.position = "fixed";
        overlay.style.top = "0";
        overlay.style.left = "0";
        overlay.style.width = "100%";
        overlay.style.height = "100%";
        overlay.style.background = "rgba(0,0,0,.9)";
        overlay.style.display = "flex";
        overlay.style.alignItems = "center";
        overlay.style.justifyContent = "center";
        overlay.style.zIndex = "99999";

        const image = document.createElement("img");

        image.src = this.src;
        image.style.maxWidth = "90%";
        image.style.maxHeight = "90%";
        image.style.borderRadius = "20px";
        image.style.boxShadow = "0 20px 40px rgba(255,255,255,.2)";

        overlay.appendChild(image);
        document.body.appendChild(overlay);

        overlay.onclick = function () {
            overlay.remove();
        };
    });
});

const heroBtn = document.querySelector(".hero-btn");

if (heroBtn) {
    heroBtn.addEventListener("mouseenter", function () {
        heroBtn.style.transform = "scale(1.08)";
    });

    heroBtn.addEventListener("mouseleave", function () {
        heroBtn.style.transform = "scale(1)";
    });
}

const icons = document.querySelectorAll(".social i");

icons.forEach(icon => {
    icon.addEventListener("mouseenter", () => {
        icon.style.color = "#ffffff";
    });

    icon.addEventListener("mouseleave", () => {
        icon.style.color = "#d8b36a";
    });
});

window.addEventListener("scroll", () => {
    const hero = document.querySelector(".hero");

    if (hero) {
        hero.style.backgroundPositionY = window.pageYOffset * 0.5 + "px";
    }
});

setTimeout(() => {
    console.log("Bienvenue chez Beauty Elegance 🌸");
}, 1000);