console.log("Portfolio Ilcham Hakhim Loaded!");

document.addEventListener("DOMContentLoaded", function() {
    alert("Selamat datang di portfolio Ilcham Hakhim!");
});

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        if(sectionTop < window.innerHeight - 100){
            section.classList.add("show");
        }
    });
});

const nav = document.querySelector("nav");

document.addEventListener("mousemove", function(e) {
    if (e.clientY < 60) {
        nav.style.transform = "translateY(0)";
        nav.style.opacity = "1";
    } else {
        nav.style.transform = "translateY(-100%)";
        nav.style.opacity = "0";
    }
});
