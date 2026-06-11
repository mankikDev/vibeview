// about.js

document.addEventListener("DOMContentLoaded", () => {
    const tabButtons = document.querySelectorAll(".tab-button");
    const tabContents = document.querySelectorAll(".tab-content");

    // Function to handle tab switching
    function switchTab(targetTabId) {
        // 1. Deactivate all buttons and content
        tabButtons.forEach(btn => btn.classList.remove("active"));
        tabContents.forEach(content => content.classList.remove("active"));

        // 2. Activate the selected button
        const activeButton = document.querySelector(`.tab-button[data-tab="${targetTabId}"]`);
        if (activeButton) {
            activeButton.classList.add("active");
        }

        // 3. Activate the corresponding content
        const activeContent = document.getElementById(targetTabId);
        if (activeContent) {
            activeContent.classList.add("active");
        }
    }

    // Add event listeners to all tab buttons
    tabButtons.forEach(button => {
        button.addEventListener("click", () => {
            const targetTab = button.dataset.tab;
            switchTab(targetTab);
        });
    });

    // Initialize the page by ensuring the default (first) tab is active
    if (tabButtons.length > 0) {
        // Use the data-tab attribute of the first button for initial load
        const initialTab = tabButtons[0].dataset.tab;
        switchTab(initialTab);
    }
});

// about.js (Append the following code for Modal Logic)

document.addEventListener("DOMContentLoaded", () => {
    // ... existing tab logic runs here ...

    // --- Modal Logic ---
    const modal = document.getElementById("feedbackModal");
    const openBtn = document.querySelector(".contact-section .outline-button"); // The 'Submit Feedback' button
    const closeBtn = document.querySelector(".close-btn");
    const feedbackForm = document.getElementById("feedbackForm");

    // 1. Open Modal
    openBtn.addEventListener("click", (e) => {
        e.preventDefault(); // Prevent default button behavior (like form submission if it was inside one)
        modal.style.display = "block";
    });

    // 2. Close Modal using 'x' button
    closeBtn.addEventListener("click", () => {
        modal.style.display = "none";
    });

    // 3. Close Modal when clicking outside of the content
    window.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    });

    // 4. Handle Form Submission (Placeholder)
    feedbackForm.addEventListener("submit", (e) => {
        e.preventDefault(); // Stop the form from reloading the page
        
        // --- REAL-WORLD IMPLEMENTATION: 
        // Here you would typically collect form data and send it to a server (e.g., using fetch() or an AJAX call).
        
        // For demonstration:
        alert("Thank you for your feedback! We've received your Vibe.");
        
        feedbackForm.reset(); // Clear the form fields
        modal.style.display = "none"; // Close the modal
    });
});