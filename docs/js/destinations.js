// DESTINATION CATEGORY FILTER

document.addEventListener("DOMContentLoaded", function () {

    const destinationFilters =
        document.querySelectorAll(".destination-filter");

    const destinationItems =
        document.querySelectorAll(".destination-grid .destination-item");

    destinationFilters.forEach(button => {

        button.addEventListener("click", function () {

            destinationFilters.forEach(btn =>
                btn.classList.remove("active")
            );

            this.classList.add("active");

            const selectedCategory = this.dataset.filter;

            destinationItems.forEach(item => {

                const category = item.dataset.category;

                if (
                    selectedCategory === "all" ||
                    category === selectedCategory
                ) {
                    item.style.display = "";
                } else {
                    item.style.display = "none";
                }

            });

        });

    });

});