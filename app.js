const btn = document.getElementById("enter-btn");
btn.addEventListener("click", () => {
    const target = document.querySelector(".about-wrapper");
    if (target) {
        target.scrollIntoView({ behavior: "smooth" });
    }
});