// Welcome Message
console.log("Welcome to Prince's Portfolio!");

// Navigation Click
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function() {
        console.log("Navigating to " + this.textContent);
    });
});