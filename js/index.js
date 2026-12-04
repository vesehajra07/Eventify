document.querySelectorAll('a[href^="event-details"]').forEach(link => {
    link.addEventListener("click", event => {
        if (localStorage.getItem("loggedIn") !== "true") {
            event.preventDefault();
            window.location.href = "signup.html";
        }
    });
});

// Slider
const slider = document.querySelector(".event-list");

document.getElementById("slide-prev").addEventListener("click", () => {
    slider.scrollBy({ left: -365 });
});

document.getElementById("slide-next").addEventListener("click", () => {
    slider.scrollBy({ left: 365 });
});

// Detajet hapen veç nëse përdoruesi është i kyçur
document.querySelectorAll('a[href^="event-details"]').forEach(link => {
    link.addEventListener("click", event => {
        if (localStorage.getItem("loggedIn") !== "true") {
            event.preventDefault();
            window.location.href = "signup.html";
        }
    });
});