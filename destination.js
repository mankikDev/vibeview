// destination.js
// NOTE: You must include the FULL 'destinations' object here for the detail page to load.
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
// End of destinations object copy.

document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const placeName = params.get('place');
    
    const detailHero = document.getElementById('detail-hero');
    const detailName = document.getElementById('detail-name');
    const detailMeta = document.getElementById('detail-meta');
    const detailDescription = document.getElementById('detail-description');
    const essentialsList = document.getElementById('detail-essentials');
    const pageTitle = document.getElementById('detail-page-title');

    if (!placeName) {
        // Fallback for "Destination Not Found" with better styling
        detailHero.style.backgroundImage = `url(https://placehold.co/1200x600/333333/FFFFFF?text=Error%20404%0ADestination%20Not%20Specified)`;
        detailName.textContent = "Error: Destination Not Specified";
        detailMeta.textContent = "Please return to the homepage to select a vibe.";
        detailDescription.textContent = "";
        essentialsList.innerHTML = '';
        return;
    }

    // 2. Find the Destination Data
    let selectedPlace = null;
    let moodVibe = '';

    for (const mood in destinations) {
        const found = destinations[mood].find(p => p.name.replace(/\s/g, '-') === placeName);
        if (found) {
            selectedPlace = found;
            moodVibe = mood;
            break;
        }
    }

    if (selectedPlace) {
        // 3. Populate HTML elements
        pageTitle.textContent = `VibeView | ${selectedPlace.name}`;
        
        // Hero Section
        detailHero.style.backgroundImage = `url(${selectedPlace.image}), linear-gradient(to top, rgba(0, 40, 80, 0.9), rgba(0, 40, 80, 0.5))`;
        
        // Content
        detailName.textContent = selectedPlace.name;
        detailMeta.textContent = `${moodVibe} Vibe`;
        detailDescription.textContent = selectedPlace.description;

        // Travel Essentials
        essentialsList.innerHTML = `
            <li><strong style="color: #005bea;">Primary Vibe:</strong> ${moodVibe}</li>
            <li><strong style="color: #005bea;">Location Type:</strong> ${selectedPlace.type}</li>
            <li><strong style="color: #005bea;">Ideal Duration:</strong> ${selectedPlace.duration}</li>
            <li><strong style="color: #005bea;">Budget Level:</strong> ${selectedPlace.budget}</li>
        `;
    } else {
        // Handling the "Destination Not Found" case
        detailHero.style.backgroundImage = `url(https://placehold.co/1200x600/FF5722/FFFFFF?text=404%0ADestination%20Not%20Found)`;
        detailName.textContent = "Destination Not Found";
        detailMeta.textContent = "The requested place could not be found in our directory.";
        detailDescription.textContent = "Please use the 'Back to Vibe Selection' link to choose a new destination.";
        essentialsList.innerHTML = '';
    }
});