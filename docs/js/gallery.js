
// ==================================
// ALPINE ASCENTS - GALLERY JAVASCRIPT
// ==================================
// GALLERY FILTER

const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach(btn => {

    btn.addEventListener("click", function () {

        filterButtons.forEach(button => {
            button.classList.remove("active");
        });

        this.classList.add("active");

        const filterValue = this.dataset.filter;

        galleryItems.forEach(item => {

            const category = item.dataset.category;

            if (filterValue === "all" || category === filterValue) {
                item.classList.remove("hide");
            } else {
                item.classList.add("hide");
            }

        });

    });

});


// ==================================
// IMAGE LIGHTBOX
// ==================================

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

const viewButtons = document.querySelectorAll(".view-btn");
const galleryImages = document.querySelectorAll(".gallery-card img");

function showLightbox(image) {

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;

    lightbox.classList.add("show");

    document.body.style.overflow = "hidden";

}


// Open image
viewButtons.forEach(button => {

    button.addEventListener("click", function () {

        showLightbox(this.closest(".gallery-card").querySelector("img"));
    });

});

galleryImages.forEach(image => {

    image.addEventListener("click", () => {
        showLightbox(image);
    });

});


// Close image
function hideLightbox() {

    lightbox.classList.remove("show");

    lightboxImage.src = "";

    document.body.style.overflow = "";

}


// Close button
closeLightbox.addEventListener("click", hideLightbox);


// Click outside image
lightbox.addEventListener("click", function (event) {

    if (event.target === lightbox || event.target === lightboxImage) {

        hideLightbox();

    }

});


// Escape key
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && lightbox.classList.contains("show")) {

        hideLightbox();

    }

});


// ==================================
// ADVENTURE SLIDER
// Runs if slider HTML is present
// ==================================

const slider = document.getElementById("adventureSlider");

if (slider) {

    const slides = slider.querySelectorAll(".adventure-slide");
    const dots = slider.querySelectorAll(".slider-dot");

    const nextButton = document.getElementById("nextSlide");
    const prevButton = document.getElementById("prevSlide");

    let currentSlide = 0;
    let autoSlide;

    function showSlide(index) {

        slides[currentSlide].classList.remove("active");
        dots[currentSlide]?.classList.remove("active");

        currentSlide = (index + slides.length) % slides.length;

        slides[currentSlide].classList.add("active");
        dots[currentSlide]?.classList.add("active");

    }

    function startAutoSlide() {

        stopAutoSlide();

        autoSlide = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 4000);

    }

    function stopAutoSlide() {
        clearInterval(autoSlide);
    }

    nextButton?.addEventListener("click", () => {

        showSlide(currentSlide + 1);
        startAutoSlide();

    });

    prevButton?.addEventListener("click", () => {

        showSlide(currentSlide - 1);
        startAutoSlide();

    });

    dots.forEach((dot, index) => {

        dot.addEventListener("click", () => {

            showSlide(index);
            startAutoSlide();

        });

    });

    slider.addEventListener("mouseenter", stopAutoSlide);
    slider.addEventListener("mouseleave", startAutoSlide);

    startAutoSlide();

}
