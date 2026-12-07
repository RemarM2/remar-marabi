// MOBILE MENU
function toggleMenu() {
    document.getElementById("navbar")
        .classList.toggle("active");
}

// CLOSE MENU WHEN CLICKING A LINK
document.querySelectorAll("#navbar a")
.forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("navbar")
            .classList.remove("active");
    });
});

// CONTACT FORM
document.getElementById("contactForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("name").value;

    alert("Thank you, " + name +
          "! Your message has been received.");

    this.reset();
});