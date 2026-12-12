const users = JSON.parse(localStorage.getItem("users") || "[]");
const currentUser = localStorage.getItem("currentUser");
const user = users.find(item => item.username === currentUser);

if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
}

if (user) {
    document.getElementById("profile-fullname").textContent = user.fullname;
    document.getElementById("profile-username").textContent = user.username;
    document.getElementById("profile-email").textContent = user.email;
}

document.getElementById("logout").addEventListener("click", () => {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
});