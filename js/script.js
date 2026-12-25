
// Current year
document.getElementById("year").textContent = new Date().getFullYear();

// Navigate between screens
function navigate(pageId) {
    if (!document.getElementById(pageId)) {
        return;
    }

    window.location.hash = pageId;
}

// Show screen based on URL hash
function showPage() {
    const pageId = window.location.hash.replace("#", "") || "home";

    const selectedPage = document.getElementById(pageId);

    // If invalid URL, show home
    const finalPage = selectedPage ? pageId : "home";

    // Hide all screens
    document.querySelectorAll(".screen").forEach((screen) => {
        screen.classList.remove("active");
    });

    // Show selected screen
    document.getElementById(finalPage).classList.add("active");

    // Scroll to top
    window.scrollTo(0, 0);
}

// Run when URL changes
window.addEventListener("hashchange", showPage);

// Run when website loads
window.addEventListener("DOMContentLoaded", showPage);
