const revealNodes = document.querySelectorAll(".scroll-reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealNodes.forEach((node) => revealObserver.observe(node));
} else {
    revealNodes.forEach((node) => node.classList.add("is-visible"));
}

const currentPage = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll("nav a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPage) {
        link.classList.add("active");
    }
});

const engineTrack = document.getElementById("engine-scroll-track");
const frontTrack = document.getElementById("front-scroll-track");

const activateStoryTrack = (track) => {
    const lines = Array.from(track.querySelectorAll(".engine-line"));
    const onScroll = () => {
        const rect = track.getBoundingClientRect();
        const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
        const total = rect.height + viewportHeight;
        const progress = Math.min(1, Math.max(0, (viewportHeight - rect.top) / total));
        const activeIndex = Math.min(lines.length - 1, Math.floor(progress * lines.length));

        lines.forEach((line, index) => {
            line.classList.toggle("active", index <= activeIndex);
        });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
};

if (engineTrack) {
    activateStoryTrack(engineTrack);
}

if (frontTrack) {
    activateStoryTrack(frontTrack);
}

const hero = document.querySelector(".hero-animated");
if (hero) {
    const heroImages = [
        "images/hero-main.jpg",
        "images/hero-alt-1.jpg",
        "images/hero-alt-2.jpg"
    ];
    let heroIndex = 0;

    setInterval(() => {
        heroIndex = (heroIndex + 1) % heroImages.length;
        hero.style.transition = "background-image 1s ease-in-out";
        hero.style.backgroundImage =
            "linear-gradient(180deg, rgba(7, 9, 15, 0.4), rgba(7, 9, 15, 0.95)), url('" +
            heroImages[heroIndex] +
            "')";
    }, 5500);
}

const homePanels = document.querySelectorAll("[data-panel-id]");
const railLinks = document.querySelectorAll(".rail-dot[data-rail-target]");
const progressBar = document.getElementById("scroll-progress-bar");
if (homePanels.length && railLinks.length) {
    document.body.classList.add("home-snap");
    const panelObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            entry.target.classList.toggle("in-view", entry.isIntersecting);
            if (entry.isIntersecting) {
                const panelId = entry.target.getAttribute("data-panel-id");
                railLinks.forEach((link) => {
                    const isMatch = link.getAttribute("data-rail-target") === panelId;
                    link.classList.toggle("active", isMatch);
                });
            }
        });
    }, { threshold: 0.55 });

    homePanels.forEach((panel) => panelObserver.observe(panel));
}

if (progressBar) {
    const updateProgress = () => {
        const scrollTop = window.scrollY || window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
        progressBar.style.height = `${progress * 100}%`;
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();
}
