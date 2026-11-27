
// ===================================
// TOUR CATEGORY FILTER
// ===================================

document.addEventListener("DOMContentLoaded", function () {

    const tourFilters = document.querySelectorAll(".tour-filter");
    const tourItems = document.querySelectorAll(".tour-item");

    tourFilters.forEach(button => {

        button.addEventListener("click", function () {

            // Remove active class
            tourFilters.forEach(btn => {
                btn.classList.remove("active");
            });

            // Add active class
            this.classList.add("active");

            // Selected category
            const selectedCategory = this.dataset.filter;

            // Filter tours
            tourItems.forEach(item => {

                const category = item.dataset.category;

                if (
                    selectedCategory === "all" ||
                    category === selectedCategory
                ) {
                    item.classList.remove("hide");
                } else {
                    item.classList.add("hide");
                }

            });

        });

    });

});
document.addEventListener("DOMContentLoaded", function () {

    const buttons = document.querySelectorAll(".tour-filter");
    const tours = document.querySelectorAll(".tour-item");

    buttons.forEach(button => {

        button.addEventListener("click", function () {

            // Active button change
            buttons.forEach(btn => {
                btn.classList.remove("active");
            });

            this.classList.add("active");

            const filter = this.dataset.filter;

            // Show selected category
            tours.forEach(tour => {

                const category = tour.dataset.category;

                if (filter === "all" || category === filter) {
                    tour.classList.remove("hide");
                } else {
                    tour.classList.add("hide");
                }

            });

        });

    });

});
// TOUR CATEGORY FILTER

document.addEventListener("DOMContentLoaded", function () {

    const buttons = document.querySelectorAll(".tour-filter");
    const tours = document.querySelectorAll(".tour-item");

    buttons.forEach(button => {

        button.addEventListener("click", function () {

            buttons.forEach(btn => {
                btn.classList.remove("active");
            });

            this.classList.add("active");

            const filter = this.dataset.filter;

            tours.forEach(tour => {

                const category = tour.dataset.category;

                if (filter === "all" || category === filter) {
                    tour.classList.remove("hide");
                } else {
                    tour.classList.add("hide");
                }

            });

        });

    });

});