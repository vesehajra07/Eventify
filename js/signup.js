
const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", function(event) {
    event.preventDefault();

    // Marrja e të dhënave
    const fullname = document.getElementById("fullname").value.trim();
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm-password").value;
    const gender = document.getElementById("gender").value;

    // Kontrollimi i fushave
    if (!fullname || !username || !email || !password || !confirmPassword || !gender) {
        alert("Please fill in all fields!");
        return;
    }

    // Kontrollimi i password-it
    if (password.length < 8) {
        alert("Password must contain at least 8 characters!");
        return;
    }

    // Kontrollimi i password-eve
    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    window.location.href = "index.html";

});
