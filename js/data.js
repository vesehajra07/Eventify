const events = [
    ["2026-12-04", "2026-12-04", "FIFI - Me Laps e Letër", "music", "Salla 1 Tetori, Prishtina", "concert.jpg"],
    ["2026-12-05", "2026-12-05", "Jazz Nights: Armend Xhaferi Trio", "music", "e.dh.e, Prishtina", "prishtinajazz.jpg"],
    ["2026-12-05", "2026-12-05", "KB Bora vs KB Bashkimi", "sports", "Prishtina", "basketboll1.jpg"],
    ["2026-12-05", "2026-12-05", "KB Peja vs KB Ylli", "sports", "Peja", "basketboll2.jpg"],
    ["2026-12-08", "2026-12-08", "Vihuela International Guitar Festival", "music", "Pallati i Rinisë, Prishtina", "festival.jpg"],
    ["2026-12-11", "2026-12-11", "Filharmonia e Kosovës: Këmbanat", "music", "Teatri Kombëtar, Prishtina", "music1.jpg"],
    ["2026-12-12", "2026-12-12", "International Anti-War Film Festival", "arts", "Kolektiv Radio, Prizren", "arts.jpg"],
    ["2026-12-14", "2026-12-14", "Orkestra Amadeus: Gala Koncert", "music", "Pallati i Rinisë, Prishtina", "music1.jpg"],
    ["2026-12-15", "2026-12-17", "Romeo dhe Xhulieta", "arts", "Teatri Kombëtar, Prishtina", "show.jpg"],
    ["2026-12-18", "2026-12-18", "Red Bull SoundClash", "music", "Salla 1 Tetori, Prishtina", "music.jpg"],
    ["2026-12-25", "2026-12-25", "Melinda Ademi Live Concert", "music", "Salla 1 Tetori, Prishtina", "music.jpg"],
    ["2026-12-26", "2026-12-26", "BUTA Live - Dimer '26", "music", "AMC Hall, Prishtina", "music.jpg"],
    ["2026-12-31", "2026-12-31", "New Year's Eve in Pristina", "music", "Sheshi Nënë Tereza, Prishtina", "festival.jpg"],
    ["2026-12-31", "2026-12-31", "New Year's Eve in Prizren", "music", "Prizren", "festival.jpg"],
    ["2027-01-10", "2027-01-10", "The Biggest Problem in the World", "arts", "Menza Ramiz Sadiku, Prishtina", "arts.jpg"],
    ["2027-02-03", "2027-02-03", "Royal Opera: Götterdämmerung (cinema)", "arts", "CineStar, Prishtina", "show.jpg"],
    ["2027-02-17", "2027-02-17", "Independence Day Celebration", "arts", "Prishtina", "festival.jpg"],
    ["2027-02-23", "2027-02-23", "Royal Opera: Così fan tutte (cinema)", "arts", "CineStar, Prishtina", "show.jpg"],
    ["2027-03-23", "2027-03-23", "Royal Ballet: Alice's Adventures in Wonderland (cinema)", "arts", "CineStar, Prishtina", "show.jpg"],
    ["2027-04-21", "2027-04-21", "GrowthBridge AI Summit", "technology", "Prishtina", "aisummit.jpg"],
    ["2027-06-09", "2027-06-09", "Peja Outdoor Festival", "music", "Peja", "outdoorfestival.jpg"],
    ["2027-07-15", "2027-07-18", "NGOM Fest Prizren 2027", "music", "Prizren", "festival.jpg"],
    ["2027-07-30", "2027-08-02", "Sunny Hill Festival 2027", "music", "Prishtina", "festival.jpg"],
    ["2027-08-06", "2027-08-14", "DokuFest 2027", "arts", "Prizren", "dokufest.jpg"]
];

const today = new Date().toLocaleDateString("sv-SE");
const upcoming = events.filter(item => item[1] >= today);

function formatDate(date) {
    return new Date(date).toLocaleDateString("en-GB", {
        day: "numeric", month: "long", year: "numeric"
    });
}

const homeList = document.querySelector(".event-list");
const eventsList = document.querySelector(".events-list");

upcoming.forEach(([start, end, title, category, place, image]) => {
    const date = start === end
        ? formatDate(start)
        : `${formatDate(start)} - ${formatDate(end)}`;

    if (homeList) {
        homeList.insertAdjacentHTML("beforeend", `
            <article class="event-card">
                <img src="../images/${image}" alt="${title}">
                <div class="event-info">
                    <p class="event-category">${category.toUpperCase()}</p>
                    <h3>${title}</h3>
                    <p class="event-date">${date}</p>
                    <p class="event-location">${place}</p>
                    <div class="event-bottom">
                        <p class="event-price">Check tickets</p>
                        <a href="event-details.html?event=${encodeURIComponent(title)}">View Details</a>
                    </div>
                </div>
            </article>
        `);
    }

    if (eventsList) {
        eventsList.insertAdjacentHTML("beforeend", `
            <article class="event-item" data-category="${category}">
                <img src="../images/${image}" alt="${title}">
                <div class="event-item-info">
                    <span class="event-category">${category.toUpperCase()}</span>
                    <h3>${title}</h3>
                    <p>${date}</p>
                    <p>${place}</p>
                </div>
                <a href="event-details.html?event=${encodeURIComponent(title)}" class="details-button">View Details</a>
            </article>
        `);
    }
});