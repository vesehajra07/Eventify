
const descriptions = {
    music: "Enjoy live music and a great atmosphere with friends.",
    sports: "Come and support your team live.",
    technology: "Learn about new ideas and meet people from the tech world.",
    arts: "Experience art and culture up close."
};

const title = new URLSearchParams(window.location.search).get("event");
const selected = events.find(item => item[2] === title);

if (selected) {
    const [start, end, name, category, place, image] = selected;

    document.getElementById("detail-title").textContent = name;
    document.getElementById("detail-category").textContent = category.toUpperCase();
    document.getElementById("detail-date").textContent =
        start === end ? formatDate(start) : `${formatDate(start)} - ${formatDate(end)}`;
    document.getElementById("detail-place").textContent = place;
    document.getElementById("detail-text").textContent = descriptions[category];

    const picture = document.getElementById("detail-image");
    picture.src = "../images/" + image;
    picture.alt = name;

    const link = document.createElement("a");
    link.href = "booking.html?event=" + encodeURIComponent(title);
    link.className = "main-button";
    link.textContent = "Book Tickets";
    document.querySelector(".details-info").append(link);
}
