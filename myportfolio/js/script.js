
// ---- Contact: Leaflet Map ----
const places = [
    {
        name: "Northern Bukidnon State College 🎓",
        lat: 8.36071,
        lng: 124.86942,
        note: "My school."
    },
    {
        name: "Police Station 🚓",
        lat: 8.36954,
        lng: 124.86806,
        note: "Police station."
    },
    {
        name: "Fire Station 🚒",
        lat: 8.36935,
        lng: 124.86795,
        note: "Fire station."
    },
    {
        name: "Municipal Hall 🏛️",
        lat: 8.37173,
        lng: 124.85643,
        note: "Municipal Hall."
    },
    {
        name: "Manolo Fortich Public Market 🛍️",
        lat: 8.36571,
        lng: 124.86500,
        note: "Manolo Fortich Public Market."
    },
    {
        name: "Manolo Fortich Plaza 🌳",
        lat: 8.36626,
        lng: 124.86625,
        note: "Manolo Fortich Centennial Plaza."
    },
    {
        name: "Matthew's Restobar 🍽️",
        lat: 8.37440,
        lng: 124.84676,
        note: "Zone 2, Sayre Highway, Diclum, Manolo Fortich."
    },
    {
        name: "Dicklum Barangay Chapel ⛪",
        lat: 8.37404,
        lng: 124.84792,
        note: "Church in Barangay Diclum, Manolo Fortich."
    }
];
const mapElement = document.getElementById("map");

if (mapElement) {
    if (typeof L === "undefined") {
        console.error("Leaflet did not load. Check your internet connection and Leaflet script link.");
    } else {
        const map = L.map(mapElement).setView([8.374, 124.847], 14);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            maxZoom: 19,
            attribution: "&copy; OpenStreetMap contributors"
        }).addTo(map);

        const bounds = [];

        places.forEach(place => {
            const coords = [place.lat, place.lng];

            const marker = L.marker(coords).addTo(map);

            marker.bindPopup(`
                <strong>${place.name}</strong>
                <p>${place.note}</p>
                <small>Welcome to my map! ♡</small>
            `);

            marker.on("click", () => {
                map.flyTo(coords, 17, {
                    animate: true,
                    duration: 1.5
                });
            });

            bounds.push(coords);
        });

        map.fitBounds(bounds, { padding: [30, 30] });

        setTimeout(() => map.invalidateSize(), 300);

        console.log("Jade's map loaded successfully!");
    }
}
