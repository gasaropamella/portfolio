
console.log("Welcome to GASARO PAMELLA's Portfolio!");

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        console.log("You clicked: " + link.textContent);
    });
});
