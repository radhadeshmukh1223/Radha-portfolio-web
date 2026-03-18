function toggleMenu() {
    let menu = document.getElementById("menu");
    menu.classList.toggle("show");
}

function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}

function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        alert("Please fill all fields");
        return false;
    }

    alert("Message sent successfully!");
    return true;
}

function toggleDarkMode() {
    document.body.classList.toggle("dark");
}