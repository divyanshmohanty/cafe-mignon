document.addEventListener("DOMContentLoaded", function () {
    // 1. Mobile Navigation Toggle
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", function () {
            navMenu.classList.toggle("open");
        });
    }

    // 2. Category Filter on Menu & Cakes Page
    const filterButtons = document.querySelectorAll(".filter-btn");
    const creationCards = document.querySelectorAll(".creation-card");

    for (let i = 0; i < filterButtons.length; i++) {
        filterButtons[i].addEventListener("click", function (e) {
            const selectedFilter = e.currentTarget.getAttribute("data-filter");

            // Update active button styling
            for (let j = 0; j < filterButtons.length; j++) {
                filterButtons[j].classList.remove("active");
            }
            e.currentTarget.classList.add("active");

            // Show or hide cards based on category
            for (let k = 0; k < creationCards.length; k++) {
                const cardCategory = creationCards[k].getAttribute("data-category");
                if (selectedFilter === "all" || cardCategory === selectedFilter) {
                    creationCards[k].classList.remove("hidden");
                } else {
                    creationCards[k].classList.add("hidden");
                }
            }
        });
    }

    // 3. Photo Preview Modal on Menu & Cakes Page
    const previewButtons = document.querySelectorAll(".preview-btn");
    const photoModal = document.getElementById("photo-modal");
    const modalImage = document.getElementById("modal-image");
    const modalCaption = document.getElementById("modal-caption");
    const closeModal = document.getElementById("close-modal");

    if (photoModal && modalImage && modalCaption && closeModal) {
        for (let i = 0; i < previewButtons.length; i++) {
            previewButtons[i].addEventListener("click", function (e) {
                const card = e.currentTarget.parentElement.parentElement.parentElement;
                const img = card.querySelector(".preview-img");
                const title = card.querySelector("h3");

                if (img && title) {
                    modalImage.setAttribute("src", img.getAttribute("src"));
                    modalImage.setAttribute("alt", img.getAttribute("alt"));
                    modalCaption.textContent = title.textContent + " — For customized cakes or bookings, contact us.";
                    photoModal.classList.remove("hidden");
                    photoModal.classList.add("active");
                }
            });
        }

        closeModal.addEventListener("click", function () {
            photoModal.classList.remove("active");
            photoModal.classList.add("hidden");
        });
    }

    // 4. Form Input Validation Check on Contact Page
    const contactForm = document.getElementById("contact-form");
    const formFeedback = document.getElementById("form-feedback");

    if (contactForm && formFeedback) {
        contactForm.addEventListener("submit", function () {
            const nameInput = document.getElementById("customer-name");
            const phoneInput = document.getElementById("customer-phone");

            const cleanName = nameInput.value.trim();
            const cleanPhone = phoneInput.value.trim();

            if (cleanName.length < 2 || cleanPhone.length < 10) {
                formFeedback.textContent = "Please enter a valid name and 10-digit phone number.";
            } else {
                formFeedback.textContent = "Opening your email app to send your request to Cafe Mignon...";
            }
        });
    }
});