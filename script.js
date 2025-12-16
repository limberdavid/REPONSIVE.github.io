/* TEMA */
if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
}

function toggleTheme() {
    document.body.classList.toggle("light");
    localStorage.setItem(
        "theme",
        document.body.classList.contains("light") ? "light" : "dark"
    );
}

/* BORDES */
function toggleBorders() {
    document.querySelectorAll(".card, .fancy, .hero-background")
        .forEach(el => {
            el.style.borderStyle =
                el.style.borderStyle === "dashed" ? "solid" : "dashed";
        });
}

/* RESOLUCIÓN */
function updateRes() {
    document.getElementById("res").textContent =
        `📐 ${window.innerWidth} x ${window.innerHeight}`;
}

window.addEventListener("resize", updateRes);
updateRes();

/* SCROLL REVEAL */
const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, { threshold: 0.15 });

reveals.forEach(r => observer.observe(r));

