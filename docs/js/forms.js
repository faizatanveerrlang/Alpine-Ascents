document.addEventListener("DOMContentLoaded", function () {
    const forms = document.querySelectorAll("#bookingForm, #contactForm");

    forms.forEach(function (form) {
        const nameField = form.querySelector(".name-field");
        const message = form.querySelector(".form-message");

        if (nameField) {
            nameField.addEventListener("input", function () {
                this.value = this.value.replace(/[^\p{L}\s]/gu, "");
                this.setCustomValidity("");
                this.classList.remove("is-invalid");
            });
        }

        form.querySelectorAll("input, textarea, select").forEach(function (field) {
            field.addEventListener("input", function () {
                this.setCustomValidity("");
                this.classList.remove("is-invalid");
                if (message) {
                    message.textContent = "";
                }
            });
        });

        form.addEventListener("submit", function (event) {
            event.preventDefault();
            let valid = true;

            if (nameField) {
                const cleanName = nameField.value.trim();
                if (!/^[\p{L}\s]{3,50}$/u.test(cleanName)) {
                    nameField.setCustomValidity("Name must contain only letters and spaces.");
                    nameField.classList.add("is-invalid");
                    valid = false;
                }
            }

            if (!form.checkValidity()) {
                valid = false;
            }

            form.querySelectorAll("input, textarea, select").forEach(function (field) {
                if (!field.checkValidity()) {
                    field.classList.add("is-invalid");
                }
            });

            if (!valid) {
                if (message) {
                    message.textContent = "Please correct the highlighted fields.";
                    message.style.color = "#dc3545";
                }
                form.querySelector(".is-invalid")?.focus();
                return;
            }

            if (message) {
                message.textContent = form.id === "bookingForm"
                    ? "Your inquiry is valid and ready to send."
                    : "Your message is valid and ready to send.";
                message.style.color = "#198754";
            }

            form.reset();
            form.querySelectorAll(".is-invalid").forEach(function (field) {
                field.classList.remove("is-invalid");
            });
        });
    });

    const bookingDate = document.querySelector("#bookingDate");
    if (bookingDate) {
        const today = new Date();
        const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
            .toISOString()
            .split("T")[0];
        bookingDate.min = localDate;
    }
});
