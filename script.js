// Himel Exchanger

console.log("Welcome to Himel Exchanger!");

const btn = document.querySelector(".btn");

btn.addEventListener("mouseenter", () => {
    btn.style.transform = "scale(1.08)";
    btn.style.transition = "0.3s";
});

btn.addEventListener("mouseleave", () => {
    btn.style.transform = "scale(1)";
});