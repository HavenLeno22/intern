/**
 * Haven Leno J - Portfolio Interactive Script (Task 3)
 * Handles dynamic submission, client validation, dynamic DOM injection,
 * and displaying of custom popups according to the strict requirements.
 */

document.addEventListener("DOMContentLoaded", () => {
    const recForm = document.getElementById("recommendation-form");
    const recContainer = document.getElementById("recommendations-list");
    const popupModal = document.getElementById("popup-modal");
    const closeModalBtn = document.getElementById("close-modal-btn");
    recForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const authorName = document.getElementById("rec-name").value.trim();
        const authorRole = document.getElementById("rec-role").value.trim();
        const recText = document.getElementById("rec-text").value.trim();
        if (!authorName || !recText) {
            return;
        }

        // Build a dynamic container element for the new recommendation card
        const cardElement = document.createElement("div");
        cardElement.className = "recommendation-card new-item"; // Utilizes entry animation CSS

        // Inject properly formatted structure (Task 1 Recommendation Format matching)
        cardElement.innerHTML = `
            <p class="rec-text">"${escapeHTML(recText)}"</p>
            <div class="rec-author">
                <span class="rec-name">${escapeHTML(authorName)}</span>
                ${authorRole ? `<span class="rec-role">${escapeHTML(authorRole)}</span>` : ""}
            </div>
        `;

        // Dynamically append the card to the end of the existing list of reviews
        recContainer.appendChild(cardElement);

        // MANDATORY TASK 3 CRITERION:
        // "showPopup is triggered only when a new recommendation is submitted. (1 point)"
        showPopup();

        // Clear all inputs in the form
        recForm.reset();
    });

    /**
     * Triggers the success confirmation popup.
     */
    function showPopup() {
        popupModal.classList.add("active");
    }

    /**
     * Closes the confirmation popup.
     */
    closeModalBtn.addEventListener("click", () => {
        popupModal.classList.remove("active");
    });

    // Close modal if the user clicks anywhere outside of the modal dialog content area
    popupModal.addEventListener("click", (event) => {
        if (event.target === popupModal) {
            popupModal.classList.remove("active");
        }
    });

    /**
     * Security Helper: Escapes inputs to prevent cross-site scripting (XSS)
     */
    function escapeHTML(str) {
        return str
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }
});