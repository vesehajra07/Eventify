const categoryCards = document.querySelectorAll(".category-card");
const eventItems = document.querySelectorAll(".event-item");

const noEventsMessage = document.getElementById("no-events");
const searchInput = document.getElementById("event-search");
const searchButton = document.getElementById("search-button");
const showAllButton = document.getElementById("show-all-events");

const params = new URLSearchParams(window.location.search);

let selectedCategory = params.get("category") || "all";
let selectedLocation = params.get("location") || "";

searchInput.value = params.get("search") || "";

function filterEvents() {
    const searchValue = searchInput.value.toLowerCase().trim();
    let visibleCount = 0;

    eventItems.forEach(item => {
        const name = item.querySelector("h3").textContent.toLowerCase();
        const place = item.querySelector(".event-item-info p:last-child").textContent.toLowerCase();

        const matchesCategory =
            selectedCategory === "all" ||
            item.dataset.category === selectedCategory;

        const matchesSearch = name.includes(searchValue);
        const matchesLocation = place.includes(selectedLocation);

        if (matchesCategory && matchesSearch && matchesLocation) {
            item.style.display = "flex";
            visibleCount++;
        } else {
            item.style.display = "none";
        }
    });

    noEventsMessage.style.display = visibleCount === 0 ? "block" : "none";
}

categoryCards.forEach(card => {
    card.addEventListener("click", function() {
        selectedCategory = this.dataset.filter;

        categoryCards.forEach(item => item.classList.remove("active"));
        this.classList.add("active");

        filterEvents();
    });
});

showAllButton.addEventListener("click", () => {
    selectedCategory = "all";
    selectedLocation = "";
    searchInput.value = "";

    categoryCards.forEach(card => card.classList.remove("active"));

    filterEvents();
});

searchButton.addEventListener("click", filterEvents);

searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        filterEvents();
    }
});

filterEvents();

document.querySelectorAll('a[href^="event-details"]').forEach(link => {
    link.addEventListener("click", event => {
        if (localStorage.getItem("loggedIn") !== "true") {
            event.preventDefault();
            window.location.href = "signup.html";
        }
    });
});