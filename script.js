// script.js: REPLACE the entire file's content with this updated code.

// Mood-based destination data (Ensure this entire object is updated with the tags)
const destinations = { 
    Relaxing: [
        { name: "Kerala Backwaters", image: "images/kerala.jpg", description: "Peaceful houseboat rides and palm-fringed lagoons — perfect for unwinding.", type: "Coastal", duration: "WeekLong", budget: "Medium" },
        { name: "Rishikesh", image: "images/rishikesh.jpeg", description: "Serene riverbanks, yoga retreats, and calm surroundings.", type: "Mountain", duration: "Weekend", budget: "Low" }
        // ... (Include ALL mood data here for the page to function standalone)
    ],
    Adventurous: [
        { name: "Manali", image: "images/manali.avif", description: "Snowy peaks, paragliding, and trekking for thrill-seekers.", type: "Mountain", duration: "WeekLong", budget: "Medium" },
        { name: "Leh-Ladakh", image: "images/laddakh.jpeg", description: "Biking across mountain passes and breathtaking adventure trails.", type: "Mountain", duration: "Longer", budget: "High" }
    ],
    Romantic: [
        { name: "Udaipur", image: "images/udaipur.jpeg", description: "City of lakes and palaces — ideal for couples and romantic escapes.", type: "Heritage", duration: "Weekend", budget: "High" },
        { name: "Goa", image: "images/goa.jpg", description: "Beautiful beaches, candlelight dinners, and sunsets for two.", type: "Beach", duration: "WeekLong", budget: "Medium" }
    ],
    Energetic: [
        { name: "Mumbai", image: "images/mumbai.jpeg", description: "The city that never sleeps — nightlife, music, and endless energy.", type: "City", duration: "Weekend", budget: "High" },
        { name: "Bangalore", image: "images/Bengaluru.jpg", description: "Pubs, parties, and youthful vibes all around.", type: "City", duration: "Weekend", budget: "Medium" }
    ],
    Peaceful: [
        { name: "Dharamshala", image: "images/dharamshala.jpeg", description: "Monasteries, mountains, and moments of inner peace.", type: "Mountain", duration: "WeekLong", budget: "Medium" },
        { name: "Coorg", image: "images/coorg.jpeg", description: "Coffee plantations and misty hills for peaceful mornings.", type: "Mountain", duration: "Weekend", budget: "Medium" }
    ],
    Vibrant: [
        { name: "Jaipur", image: "images/jaipur.jpeg", description: "The Pink City — colorful culture, forts, and traditional markets.", type: "Heritage", duration: "WeekLong", budget: "Medium" },
        { name: "Varanasi", image: "images/varanasi.jpeg", description: "A blend of colors, culture, and spiritual energy on the Ganges.", type: "Heritage", duration: "Weekend", budget: "Low" }
    ]
};


// Global state and element selection
let currentMood = "Relaxing"; // Tracks the currently selected mood

const buttons = document.querySelectorAll(".mood-buttons button");
const cardsContainer = document.getElementById("cards-container");
const destinationTitle = document.getElementById("destination-title");
const subtext = document.querySelector(".destinations .subtext");

// NEW: Filter element selection
const locationFilter = document.getElementById("location-type-filter");
const durationFilter = document.getElementById("duration-filter");
const budgetFilter = document.getElementById("budget-filter");
const galleryTitle = document.getElementById("gallery-title");
const galleryContainer = document.getElementById("gallery-grid-container");
const loadMoreBtn = document.getElementById("load-more-btn");



// Function to render destination cards based on mood and filters
function renderCards(mood, locationType, duration, budget) {
    const moodData = destinations[mood];
    
    // 1. Apply Filters
    const filteredData = moodData.filter(place => {
        // Check if the destination tag matches the selected filter value, or if the filter is set to "All"
        const matchesLocation = locationType === "All" || place.type === locationType;
        const matchesDuration = duration === "All" || place.duration === duration;
        const matchesBudget = budget === "All" || place.budget === budget;
        
        // Only return true if ALL criteria are met
        return matchesLocation && matchesDuration && matchesBudget;
    });

    // Animate fade-out
    cardsContainer.classList.remove("fade-in");
    cardsContainer.classList.add("fade-out");

    setTimeout(() => {
        // Clear old cards
        cardsContainer.innerHTML = "";

        // 2. Add new cards or a "No Results" message
        if (filteredData.length === 0) {
            cardsContainer.innerHTML = `
                <p style="grid-column: 1 / -1; color: #777; padding: 2rem;">
                    Sorry, no destinations match the current filters. Try adjusting your selections!
                </p>
            `;
        } else {
            filteredData.forEach((place) => {
                // Prepare a URL-friendly name (e.g., "Kerala Backwaters" -> "Kerala-Backwaters")
                const urlFriendlyName = place.name.replace(/\s/g, '-'); 
                
                const card = document.createElement("div");
                card.classList.add("card", "fade-in");
                card.setAttribute("data-aos", "fade-up");
                
                // ⭐ NEW: Add click event listener for navigation ⭐
                card.addEventListener('click', () => {
                    // Navigate to destination.html, passing the place name as a URL parameter
                    window.location.href = `destination.html?place=${urlFriendlyName}`;
                });
                // ⭐ END NEW CODE ⭐

                card.innerHTML = `
                    <img src="${place.image}" alt="${place.name}">
                    <div class="card-content">
                        <h3>${place.name}</h3>
                        <p>${place.description}</p>
                    </div>
                `;
                cardsContainer.appendChild(card);
            });
        }

        // Animate fade-in
        cardsContainer.classList.remove("fade-out");
        cardsContainer.classList.add("fade-in");
        
        // Re-initialize AOS to detect new elements
        AOS.refresh(); 

    }, 400); // Wait for fade-out duration
}
// script.js: Add this function somewhere after the renderCards() function

// Function to render the photo gallery based on mood
function renderGallery(mood, count = 5) {
    const moodGallery = galleryData[mood] || [];

    // Update gallery title
    galleryTitle.textContent = `Visual Inspiration for your ${mood} Vibe`;

    // Clear previous content
    galleryContainer.innerHTML = "";

    // Render up to 'count' items (basic load more functionality)
    const itemsToRender = moodGallery.slice(0, count);

    itemsToRender.forEach((photo) => {
        const item = document.createElement("div");
        item.classList.add("gallery-item", "fade-in");
        item.innerHTML = `
            <img src="${photo.url}" alt="${photo.alt}">
        `;
        galleryContainer.appendChild(item);
    });

    // Hide Load More button if all photos are shown
    if (moodGallery.length > count) {
        loadMoreBtn.style.display = "block";
    } else {
        loadMoreBtn.style.display = "none";
    }
}

// Function to handle mood selection and filter application
function updateDestinations(newMood) {
    currentMood = newMood; // Update the global state

    // Update heading and subtext
    destinationTitle.textContent = `${newMood} Destinations`;
    subtext.textContent = `Curated locations that perfectly match your ${newMood.toLowerCase()} vibe`;

    // Reset filters when a new mood is selected
    locationFilter.value = "All";
    durationFilter.value = "All";
    budgetFilter.value = "All";

    // Render cards based on the new mood (with default 'All' filters)
    renderCards(newMood, "All", "All", "All");

    renderGallery(newMood);
}


// Mood button events
buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const mood = btn.dataset.mood;
        updateDestinations(mood);

        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
    });
});

// NEW: Filter change events
[locationFilter, durationFilter, budgetFilter].forEach(filter => {
    filter.addEventListener("change", () => {
        // Get the current values from all three filters
        const locationType = locationFilter.value;
        const duration = durationFilter.value;
        const budget = budgetFilter.value;

        // Render cards with the current mood and new filter values
        renderCards(currentMood, locationType, duration, budget);
    });
});

// Default mood on load
buttons[0].classList.add("active");
updateDestinations("Relaxing");


// script.js: Add this new object after the existing 'destinations' object

// Gallery data for visual inspiration
const galleryData = {
    Relaxing: [
        { url: "images/gallery/relaxing_1.jpg", alt: "Yoga on a serene beach", location: "Gokarna" },
        { url: "images/gallery/relaxing_2.jpg", alt: "Sunset over Kerala backwaters", location: "Alleppey" },
        { url: "images/gallery/relaxing_3.jpg", alt: "Misty coffee plantation", location: "Coorg" },
        { url: "images/gallery/relaxing_4.jpg", alt: "Meditation spot in Rishikesh", location: "Rishikesh" },
        { url: "images/gallery/relaxing_5.jpg", alt: "Quiet mountain view", location: "Darjeeling" }
    ],
    Adventurous: [
        { url: "images/gallery/adventure_1.jpg", alt: "Trekking in the Himalayas", location: "Manali" },
        { url: "images/gallery/adventure_2.jpg", alt: "Rafting on the Ganges", location: "Rishikesh" },
        { url: "images/gallery/adventure_3.jpg", alt: "Jeep safari in Jim Corbett", location: "Corbett" },
        // ... (Add more photos for Adventurous mood)
    ],
    Romantic: [
        { url: "images/gallery/romantic_1.jpg", alt: "Couple watching sunset over Lake Pichola", location: "Udaipur" },
        { url: "images/gallery/romantic_2.jpg", alt: "Candlelight dinner on Goa beach", location: "Goa" },
        // ... (Add more photos for Romantic mood)
    ],
    // *** IMPORTANT: Add data for Energetic, Peaceful, and Vibrant moods here ***
    // (You will need to create placeholder images for this to work on your local machine!)
};