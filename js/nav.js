if (localStorage.getItem("loggedIn") === "true") {
    const loginLink = document.querySelector('.nav-buttons a[href="login.html"]');
    const signupLink = document.querySelector('.nav-buttons a[href="signup.html"]');

    if (loginLink && signupLink) {
        loginLink.textContent = "Profile";
        loginLink.href = "profile.html";

        signupLink.textContent = "Log Out";
        signupLink.href = "#";
        signupLink.addEventListener("click", () => {
            localStorage.removeItem("loggedIn");
            localStorage.removeItem("currentUser");
            window.location.href = "index.html";
        });
    }
}