if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "signup.html";
}

const title = new URLSearchParams(window.location.search).get("event");
const selected = events.find(item => item[2] === title);
const form = document.getElementById("booking-form");

if (selected) {
    document.getElementById("booking-title").textContent = selected[2];
    document.getElementById("booking-info").textContent =
        `${formatDate(selected[0])} · ${selected[4]}`;
} else {
    form.hidden = true;
}

form.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("first-name").value;
    const quantity = document.getElementById("quantity").value;

    document.getElementById("booking-message").textContent =
        `Thank you, ${name}! Demo booking confirmed for ${quantity} ticket(s).`;
    form.hidden = true;
});