// Photo data array with title and accessible alt text
const PHOTOS = [
    { title: "Schwarze Katze", url: "img/cat_black.jpg", alt: "Schwarze Katze die nach oben schaut" },
    { title: "Orange Katze", url: "img/cat_orange_laying.jpg", alt: "Orange Katze die auf Bett liegt" },
    { title: "Orange Katze", url: "img/cat_orange_cleaning.jpg", alt: "Orange Katze putzt sich" },
    { title: "Siam Katze", url: "img/cat_siam.jpg", alt: "Siam Katze auf Tisch" },
    { title: "Katze im Gras", url: "img/cat_black_grass.jpg", alt: "Katze im Gras" },
    { title: "Braune Katze", url: "img/cat_brown.jpg", alt: "Braune Katze schlafend" },
    { title: "Schwarze Katze", url: "img/cat_black_laying.jpg", alt: "Schwarze Katze liegend" },
    { title: "Schwarze Katze", url: "img/cat_black_sleeping.jpg", alt: "Schwarze Katze schläft" },
    { title: "Schwarz-weiße Katze", url: "img/cat_black_white.jpg", alt: "Schwarz weiße Katze schläft" },
    { title: "Orange Katze", url: "img/cat_orange_sleeping.jpg", alt: "Orange Katze schläft" },
    { title: "Orange Katze im Schnee", url: "img/cat_orange_snow.jpg", alt: "Orange Katze läuft durch Schnee" },
    { title: "Orange Katze im Gras", url: "img/cat_orange_gras.jpg", alt: "Orange Katze liegt im Gras" },
];

let currentIndex = 0;

/**
 * Toggles between light and dark mode 
 */
document.getElementById("darkmode-toggle").addEventListener("change", function() {
    if (this.checked) {
        document.body.classList.add("light-mode");
    } else {
        document.body.classList.remove("light-mode");
    }
});

/**
 * Renders all photos as clickable thumbnail images in the gallery section.
 * Each image receives an onclick handler to open the detail overlay
 */
function renderGallery() {
    const gallery = document.getElementById("gallery");

    for (let i = 0; i < PHOTOS.length; i++) {
        const img = document.createElement("img");
        img.src = PHOTOS[i].url;
        img.alt = PHOTOS[i].alt;
        img.onclick = function() { openOverlay(i); };
        gallery.appendChild(img);
    }
}

/**
 * Opens the detail dialog overlay and displays the selected photo.
 */
function openOverlay(index) {
    currentIndex = index;
    const dialog = document.getElementById("overlay");
    dialog.showModal();
    updateOverlay();
}

/**
 * Updates the dialog content to reflect the currently selected photo.
 */
function updateOverlay() {
    document.getElementById("popup-img").src = PHOTOS[currentIndex].url;
    document.getElementById("popup-img").alt = PHOTOS[currentIndex].alt;
    document.getElementById("popup-title").innerText = PHOTOS[currentIndex].title;
    document.getElementById("popup-caption").innerText = PHOTOS[currentIndex].alt;
    document.getElementById("popup-counter").innerText = (currentIndex + 1) + "/" + PHOTOS.length;
}

/**
 * Closes the detail dialog overlay.
 */
function closeOverlay() {
    document.getElementById("overlay").close();
}

/**
 * Navigates to the previous photo in the gallery
 */
function prevPhoto() {
    if (currentIndex > 0) {
        currentIndex = currentIndex - 1;
    } else {
        currentIndex = PHOTOS.length - 1;
    }
    updateOverlay();
}

/**
 * Navigates to the next photo in the gallery.
 */
function nextPhoto() {
    if (currentIndex < PHOTOS.length - 1) {
        currentIndex = currentIndex + 1;
    } else {
        currentIndex = 0;
    }
    updateOverlay();
}

/**
 * Closes the dialog when the user clicks on the backdrop
 */
document.getElementById("overlay").addEventListener("click", function(e) {
    if (e.target === this) {
        closeOverlay();
    }
});

renderGallery();
