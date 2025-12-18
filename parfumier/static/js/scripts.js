/**
 * Previews avatar and perfume image before upload
 * With invaluable input from Roko Buljan
 */
const imagePreviewer = function (ev) {
    const inputElement = this;
    const formElement = inputElement.closest("form");
    const filenameElement = formElement.querySelector(".form-control-filename");
    const thumbnailElement = formElement.querySelector(".form-control-thumbnail");
    const files = ev.target.files;

    if (files && files[0]) {
        const file = files[0];
        if (filenameElement) filenameElement.textContent = filenameElement.dataset.text;
        const FR = new FileReader();
        FR.addEventListener("load", function (ev) {
            if (thumbnailElement) thumbnailElement.style.backgroundImage = `url("${ev.target.result}")`;
        });
        FR.readAsDataURL(file);
    }
};

const formControlFileRef = document.querySelectorAll(".form-control-file");
formControlFileRef.forEach((el) => {
    el.addEventListener("change", imagePreviewer);
});

/**
 * Fades flash messages after a set timeout
 */
document.addEventListener("DOMContentLoaded", () => {
    setTimeout(function () {
        const flash = document.getElementById("flash");
        if (flash) {
            flash.style.transition = "opacity 1s";
            flash.style.opacity = 0;
            setTimeout(() => flash.remove(), 1000);
        }
    }, 3000);
});

/**
 * Opens the delete review modal passing data to delete review
 */
document.querySelectorAll(".delete-review").forEach((btn) => {
    btn.addEventListener("click", (evt) => {
        evt.preventDefault();
        const btnData = evt.currentTarget.dataset;
        const formDeleteReview = document.getElementById("form-delete-review");
        formDeleteReview.querySelector('[name="review_id"]').value = btnData.review_id;
        formDeleteReview.querySelector('[name="perfume_id"]').value = btnData.perfume_id;
    });
});

/**
 * Opens the edit review modal passing data to edit review
 */
document.querySelectorAll(".edit-review").forEach((btn) => {
    btn.addEventListener("click", (evt) => {
        evt.preventDefault();
        const btnData = evt.currentTarget.dataset;
        const formEditReview = document.getElementById("form-edit-review");
        formEditReview.querySelector('[name="review_id"]').value = btnData.review_id;
        formEditReview.querySelector('[name="perfume_id"]').value = btnData.perfume_id;
    });
});

/**
 * Triggers the filter query - Deals with a different route
 * for the option outside the loop (create new type)
 */
const checkSelected = function () {
    if (this.value === "/type/new") return (window.location = this.value);
    if (this.value) this.closest("form").submit();
};
const selectElement = document.querySelector("#filter_query");
if (selectElement) selectElement.addEventListener("change", checkSelected);

/**
 * Pre-populates the content of the review to edit it, in the modal.
 * Using event delegation for dynamic elements if necessary, though direct binding is usually fine.
 */
document.addEventListener("click", function(e) {
    if (e.target && e.target.id === 'editFormButton') {
        const button = e.target;
        const parent = button.closest(".row") || button.closest(".card-body");
        if (parent) {
            const contentDiv = parent.querySelector(".content-review");
            if (contentDiv && window.CKEDITOR && CKEDITOR.instances.edit_review) {
                CKEDITOR.instances.edit_review.setData(contentDiv.innerHTML);
            }
        }
    }
});

/**
 * Shows modal with validation error in the event of submitting form in the modal
 * with no data on a DataRequired field.
 */
document.addEventListener("DOMContentLoaded", () => {
    const invalidInput = document.querySelector(".is-invalid");
    if (invalidInput) {
        const modalElement = invalidInput.closest(".modal");
        if (modalElement) {
            const modal = new bootstrap.Modal(modalElement);
            modal.show();
        }
    }
});

/**
 * Fallback for missing images
 */
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("img").forEach((img) => {
        img.onerror = () => {
            if (img.classList.contains("user-picture")) {
                img.src = "/static/images/default.png";
            } else if (img.classList.contains("perfume-picture")) {
                img.src = "/static/images/generic.jpg";
            }
        };
    });
});
