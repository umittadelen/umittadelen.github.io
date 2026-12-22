const sections = [
    {
        header: "PROJECTS:",
        elements: [
            { text: "Flappy Bird",               link: "https://www.umittadelen.net/flappy-bird/"},
            { text: "9Slicing Viewer",           link: "https://www.umittadelen.net/9Slicer/" },
            { text: "Unity Maze Game",           link: "https://github.com/umittadelen/UnityMazeGame/releases" },
            { text: "Xaero's Portal Locater",    link: "https://github.com/umittadelen/xaerosportallocater"},
            { text: "Heartopia Painting Helper", link: "https://www.umittadelen.net/heartopia-helper/"},
            { text: "Image Vectorizer",          link: "https://www.umittadelen.net/vectorizer/" },
            { text: "Wireframe Cube Renderer",   link: "https://www.umittadelen.net/wireframeRender/" },
            { text: "3D Maze Generator",         link: "https://www.umittadelen.net/3DMazeGen/" },
            { text: "Triangle Calculator",       link: "https://www.umittadelen.net/tricalc/" },
            { text: "Tetris",            link: "https://www.umittadelen.net/TETRIS/" },
            { text: "Github Chat",       link: "https://www.umittadelen.net/githubChat/" },
            { text: "Image Upscaler",    link: "https://www.umittadelen.net/imageUpscaler/" },
            { text: "Marlin Timelapser", link: "https://github.com/umittadelen/marlinTimelapser" },
            { text: "Mrpack<br>Viewer",  link: "https://www.umittadelen.net/mrpackViewer/" },
            { text: "3D Tic-Tac-Toe",    link: "https://www.umittadelen.net/3DTTT/" },
            { text: "Cursed Clocks (Arduino)", link: "https://github.com/umittadelen/cursed_clocks" },
            { text: "Arduino Video Renderer",  link: "https://www.umittadelen.net/arduinoVideoRenderer/" },
            { text: "Custom<br>Timer",         link: "https://www.umittadelen.net/CustomTimer/" },
            { text: "better<br>prompting",     link: "https://www.umittadelen.net/better_prompting/" },
            { text: "Text to image<br>prompt builder",  link: "https://www.umittadelen.net/PromptBuilder/" },
            { text: "chroma console<br>python package", link: "https://pypi.org/project/chromaconsole/" },
            { text: "counter",        link: "https://www.umittadelen.net/counter/" },
            { text: "celebrate",      link: "https://www.umittadelen.net/celebrate/" },
            { text: "words",          link: "https://www.umittadelen.net/words/" },
            { text: "optifine tools", link: "https://www.umittadelen.net/optifinetools/" },
            { text: "<b>EasyUI</b><br>Image Generator", link: "https://github.com/umittadelen/stableDiffusionEasyUI" },
            { text: "periodic table",             link: "https://www.umittadelen.net/periodic-table/" },
            { text: "Genetic Code<br>Calculator", link: "https://www.umittadelen.net/DenGenetiskeKoden/" },
            { text: "clock",          link: "https://www.umittadelen.net/clock/" }
        ]
    },
    {
        header: "SOCIALS:",
        elements: [
            { text: "GitHub",    icon: "github",    link: "https://github.com/umittadelen" },
            { text: "Instagram", icon: "instagram", link: "https://www.instagram.com/umittadelen/" },
            { text: "Twitter",   icon: "twitter",   link: "https://twitter.com/umittadelenmc" },
            { text: "Twitch",    icon: "twitch",    link: "https://www.twitch.tv/umittadelen" },
            { text: "LinkedIn",  icon: "linkedin",  link: "https://www.linkedin.com/in/umit-tasdelen/" },
            { text: "Bluesky",   icon: "cloud",     link: "https://umittadelen.bsky.social" },
            { text: "YouTube",   icon: "youtube",   link: "https://www.youtube.com/@umittadelen" },
            { text: "Ko-fi",     icon: "coffee",    link: "https://ko-fi.com/umittadelen" }
        ]
    },
    {
        header: "CONTACT:",
        elements: [
            { text: "<b>CLICK TO SEND MAIL</b>", link: "mailto:umittadelen1772@gmail.com" }
        ]
    }
];

function createElements() {
    const body = document.getElementById("body");
    body.style.setProperty("--section-count", sections.length);

    sections.forEach((section, sectionIndex) => {
        // Thin separator line between sections
        if (sectionIndex > 0) {
            const sep = document.createElement("div");
            sep.classList.add("section-sep");
            body.appendChild(sep);
        }

        const sectionEl = document.createElement("section");
        sectionEl.classList.add("page-section");
        sectionEl.id = section.header.replace(":", "").trim().toLowerCase();

        // Section heading
        const heading = document.createElement("div");
        heading.classList.add("section-heading");

        const h2 = document.createElement("h2");
        h2.textContent = section.header.replace(":", "").trim().toLowerCase();
        heading.appendChild(h2);


        sectionEl.appendChild(heading);

        // ── CONTACT ──────────────────────────────────────────
        if (sectionIndex === 2) {
            const wrap = document.createElement("div");
            wrap.classList.add("contact-cta-wrap");

            const sub = document.createElement("p");
            sub.classList.add("contact-subtext");
            sub.textContent = "Have a question, project idea, or just want to say hi?";
            wrap.appendChild(sub);

            // Create hitbox wrapper
            const hitbox = document.createElement("div");
            hitbox.classList.add("contact-button-hitbox");

            const btn = document.createElement("div");
            btn.classList.add("contact-btn");
            btn.innerHTML = '<i data-feather="mail"></i><span>send me a mail</span>';
            btn.addEventListener("click", () => { window.location.href = section.elements[0].link; });
            if (typeof feather !== "undefined") feather.replace({ parent: btn });
            hitbox.appendChild(btn);
            wrap.appendChild(hitbox);

            sectionEl.appendChild(wrap);

        // ── SOCIALS ──────────────────────────────────────────
        } else if (sectionIndex === 1) {
            const grid = document.createElement("div");
            grid.classList.add("socials-grid");

            section.elements.forEach((element) => {
                const wrap = document.createElement("div");
                wrap.classList.add("social-pill-wrap");
                if (element.disabled) wrap.classList.add("disabled");

                const pill = document.createElement("button");
                pill.classList.add("social-pill");
                const iconName = element.icon || "link";
                pill.innerHTML = `<i data-feather="${iconName}"></i><span>${element.text}</span>`;
                if (typeof feather !== "undefined") feather.replace({ parent: pill });

                if (!element.disabled) {
                    wrap.addEventListener("mouseenter", () => {
                        gsap.killTweensOf(pill);
                        gsap.to(pill, { duration: 0.4, ease: "power2.out", y: -3, scale: 1.04 });
                    });
                    wrap.addEventListener("mouseleave", () => {
                        gsap.killTweensOf(pill);
                        gsap.to(pill, { duration: 0.4, ease: "power2.out", y: 0, scale: 1 });
                    });
                    pill.addEventListener("click", () => { window.location.href = element.link; });
                }

                wrap.appendChild(pill);
                grid.appendChild(wrap);
            });

            sectionEl.appendChild(grid);

        // ── PROJECTS ─────────────────────────────────────────
        } else {
            const grid = document.createElement("div");
            grid.classList.add("cards-grid");

            section.elements.forEach((element, index) => {
                const wrap = document.createElement("div");
                wrap.classList.add("proj-card-wrap");
                wrap.id = `cardholder-${sectionIndex}-${index}`;
                if (element.disabled) wrap.classList.add("disabled");

                const card = document.createElement("div");
                card.classList.add("proj-card");
                card.id = `card-${sectionIndex}-${index}`;

                const p = document.createElement("p");
                p.innerHTML = element.text;
                card.appendChild(p);

                const arrow = document.createElement("span");
                arrow.classList.add("card-arrow");
                arrow.innerHTML = '<i data-feather="arrow-up-right"></i>';
                card.appendChild(arrow);
                if (typeof feather !== "undefined") feather.replace({ parent: arrow });

                if (!element.disabled) {
                    wrap.addEventListener("mouseenter", () => {
                        gsap.killTweensOf(card);
                        gsap.to(card, { duration: 0.5, ease: "elastic.out(1.5, 0.5)", y: -5, scale: 1.02 });
                        card.classList.add("hovered");
                    });
                    wrap.addEventListener("mouseleave", () => {
                        gsap.killTweensOf(card);
                        gsap.to(card, { duration: 0.5, ease: "elastic.out(1.5, 0.5)", y: 0, scale: 1 });
                        card.classList.remove("hovered");
                    });
                    wrap.addEventListener("click", () => { window.location.href = element.link; });
                }

                wrap.appendChild(card);
                grid.appendChild(wrap);
            });

            sectionEl.appendChild(grid);
        }

        body.appendChild(sectionEl);
    });
}

const HORIZONTAL = "(min-width: 1024px) and (pointer: fine)";
let scrollTween = null;

document.addEventListener("DOMContentLoaded", () => {
    createElements();
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
    initNavLinks();

    gsap.matchMedia().add(HORIZONTAL, () => {
        const sections = gsap.utils.toArray(".page-section");

        scrollTween = gsap.to(sections, {
            xPercent: -100 * (sections.length - 1),
            ease: "none",
            scrollTrigger: {
                trigger: "#body",
                pin: true,
                scrub: 0.5,
                anticipatePin: 1,
                start: "top top",
                end: () => "+=" + (sections.length * window.innerWidth),
                invalidateOnRefresh: true,
            }
        });

        return () => { scrollTween = null; };
    });

    window.addEventListener("load", () => ScrollTrigger.refresh());
});

function initNavLinks() {
    document.querySelectorAll(".nav-links a").forEach((link) => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute("href"));
            if (!target) return;

            let y;
            if (scrollTween) {
                const sections = gsap.utils.toArray(".page-section");
                const st = scrollTween.scrollTrigger;
                y = st.start + sections.indexOf(target) * ((st.end - st.start) / (sections.length - 1));
            } else {
                y = target.getBoundingClientRect().top + window.scrollY - 80;
            }

            gsap.to(window, { scrollTo: { y, autoKill: false }, duration: 1.2, ease: "power3.inOut" });
        });
    });
}
