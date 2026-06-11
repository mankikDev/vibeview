// gallery.js
// NOTE: You must include your FULL galleryData object here!
const galleryData = {
    Relaxing: [
        { url: "images/goa.jpg", alt: "Yoga on a serene beach", mood: "Relaxing" },
        { url: "images/kerala.jpg", alt: "Sunset over Kerala backwaters", mood: "Relaxing" },
        { url: "images/coffe.jpg", alt: "Misty coffee plantation", mood: "Relaxing" },
        // ... more Relaxing photos
    ],
    Adventurous: [
        { url: "images/laddakh.jpeg", alt: "Trekking in the Himalayas", mood: "Adventurous" },
        { url: "images/varanasi.jpeg", alt: "Rafting on the Ganges", mood: "Adventurous" },
        { url: "images/manali.avif", alt: "manali ice", mood: "Adventurous" },
        // ... more Adventurous photos
    ],

    Romantic: [
        { url: "images/garden.jpg", alt: "Garden", mood: "Romantic" },
        { url: "images/cafe.cms", alt: "Cafe", mood: "Romantic" },
        { url: "images/sunset.avif", alt: "Sunset", mood: "Romantic" },
        // ... more Adventurous photos
    ],
    Energetic: [
        { url: "images/clubbing.jpeg", alt: "clubing", mood: "Energetic" },
        { url: "images/treking.jpeg", alt: "treking", mood: "Energetic" },
        { url: "images/climbing.jpg", alt: "climbing", mood: "Energetic" },
        // ... more Adventurous photos
    ],
    Peaceful: [
        { url: "images/temple.jpg", alt: "temple", mood: "Peaceful" },
        { url: "images/yoga.jpg", alt: "yoga", mood: "Peaceful" },
        { url: "images/river.jpg", alt: "river bank", mood: "Peaceful" },
        // ... more Adventurous photos
    ],
    Vibrant: [
        { url: "images/laddakh.jpeg", alt: "Trekking in the Himalayas", mood: "Vibrant" },
        { url: "images/varanasi.jpeg", alt: "Rafting on the Ganges", mood: "Vibrant" },
        { url: "images/manali.avif", alt: "manali ice", mood: "Vibrant" },
        // ... more Adventurous photos
    ],
    // ... include data for Romantic, Energetic, Peaceful, and Vibrant here ...
};

// Combine all photos into one array for easier filtering
const allPhotos = [].concat(...Object.values(galleryData));

// Select elements
const moodButtons = document.querySelectorAll("#gallery-mood-buttons button");
const galleryContainer = document.getElementById("main-gallery-grid-container");
const galleryTitle = document.getElementById("gallery-current-title");

// Function to render the photo grid
function renderGalleryGrid(filterMood) {
    let photosToDisplay = [];
    
    if (filterMood === "All") {
        photosToDisplay = allPhotos;
        galleryTitle.textContent = "Showing All Vibe Photos";
    } else {
        photosToDisplay = allPhotos.filter(photo => photo.mood === filterMood);
        galleryTitle.textContent = `Visuals for the ${filterMood} Vibe`;
    }

    // Clear and populate grid
    galleryContainer.innerHTML = "";
    
    if (photosToDisplay.length === 0) {
        galleryContainer.innerHTML = `
            <p style="grid-column: 1 / -1; color: #777; padding: 2rem;">
                No photos found for the ${filterMood} vibe.
            </p>`;
        return;
    }

    photosToDisplay.forEach((photo, index) => {
        const item = document.createElement("div");
        item.classList.add("gallery-item");
        // Apply AOS animation with a delay for staggered effect
        item.setAttribute("data-aos", "zoom-in");
        item.setAttribute("data-aos-delay", index % 5 * 100); 
        
        item.innerHTML = `<img src="${photo.url}" alt="${photo.alt}">`;
        galleryContainer.appendChild(item);
    });
    AOS.refresh(); 
}

// Mood button event listeners
moodButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const mood = btn.dataset.mood;
        
        // Update active button state
        moodButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        
        // Render the filtered photos
        renderGalleryGrid(mood);
    });
});

// Initial load: Render all photos
document.addEventListener("DOMContentLoaded", () => {
    renderGalleryGrid("All");
});