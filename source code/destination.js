
// ===================================
// DESTINATION CATEGORY FILTER
// ===================================

const destinationFilters =
    document.querySelectorAll(".destination-filter");

const destinationItems =
    document.querySelectorAll(".destination-item");

destinationFilters.forEach(button => {

    button.addEventListener("click", function () {

        // Remove active class
        destinationFilters.forEach(btn => {
            btn.classList.remove("active");
        });

        // Add active class
        this.classList.add("active");

        // Selected category
        const selectedCategory = this.dataset.filter;

        // Filter cards
        destinationItems.forEach(item => {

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
