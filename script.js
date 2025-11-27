// Efek scroll sederhana
const sections = document.querySelectorAll("section");

function reveal() {
    for (let sec of sections) {
        const top = sec.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            sec.style.opacity = 1;
            sec.style.transform = "translateY(0)";
        }
    }
}

sections.forEach(sec => {
    sec.style.opacity = 0;
    sec.style.transform = "translateY(50px)";
    sec.style.transition = "0.7s";
});

window.addEventListener("scroll", reveal);
reveal();
