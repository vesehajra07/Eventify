document.querySelectorAll(".toggle-password").forEach(button => {
    button.addEventListener("click", () => {
        const input = document.getElementById(button.dataset.target);
        const hidden = input.type === "password";

        input.type = hidden ? "text" : "password";
        button.textContent = hidden ? "Hide" : "Show";
    });
});

// Remember Me dhe kalimi te Home
const form = document.querySelector("form");
const username = form.querySelector('input[type="text"]');
const remember = form.querySelector('input[type="checkbox"]');

const savedUsername = localStorage.getItem("username");

if (savedUsername) {
    username.value = savedUsername;
    remember.checked = true;
}

form.addEventListener("submit", event => {
    event.preventDefault();

    if (remember.checked) {
        localStorage.setItem("username", username.value);
    } else {
        localStorage.removeItem("username");
    }
    
    localStorage.setItem("loggedIn", "true");
    window.location.href = "index.html";
});
