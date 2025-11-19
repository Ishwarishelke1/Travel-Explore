function toggleMenu() {
var nav = document.getElementById("navLinks");
if (nav.style.display === "flex") {
nav.style.display = "none";
} else {
nav.style.display = "flex";
nav.style.flexDirection = "column";
}
}
const UNSPLASH_KEY = "ppgVi6r_IBGCZ4dFqCzfa8PdMxlGAiazUDHNV4tZ9N4";


async function searchPlacePhoto() {
    let place = document.getElementById("searchInput").value;

    if (!place) {
        alert("Please enter a place name!");
        return;
    }

    const photoURL = await getPlaceImage(place);

    document.getElementById("placeImage").src = photoURL;
}


async function getPlaceImage(place) {
    const url = `https://api.unsplash.com/search/photos?query=${place}&client_id=${UNSPLASH_KEY}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.results.length > 0) {
        return data.results[0].urls.regular;  // best photo
    } else {
        return "https://via.placeholder.com/600x400?text=No+Image+Found"; // fallback image
    }
}

