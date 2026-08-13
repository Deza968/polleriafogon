document.addEventListener("DOMContentLoaded", () => {

    /* =========================================
       FILTRO DE GALERÍA
    ========================================== */

    const filterBtns =
        document.querySelectorAll(".gallery-filter-btn");

    const galleryCards =
        document.querySelectorAll(".gallery-card");

    filterBtns.forEach(btn => {

        btn.addEventListener("click", () => {

            filterBtns.forEach(item => {
                item.classList.remove("active");
            });

            btn.classList.add("active");

            const filter = btn.dataset.filter;

            galleryCards.forEach(card => {

                if (
                    filter === "all" ||
                    card.dataset.category === filter
                ) {

                    card.style.display = "block";

                } else {

                    card.style.display = "none";

                }

            });

        });

    });


    /* =========================================
       LIGHTBOX
    ========================================== */

    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxCaption =
        document.getElementById("lightboxCaption");
    const lightboxClose =
        document.getElementById("lightboxClose");

    galleryCards.forEach(card => {

        card.addEventListener("click", () => {

            const img = card.querySelector("img");
            const title =
                card.querySelector(".gallery-overlay h3");

            lightboxImg.src = img.src;
            lightboxCaption.textContent = title.textContent;

            lightbox.classList.add("open");

        });

    });

    function closeLightbox() {
        lightbox.classList.remove("open");
    }

    lightboxClose.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", (e) => {

        if (e.target === lightbox) {
            closeLightbox();
        }

    });

    document.addEventListener("keydown", (e) => {

        if (e.key === "Escape") {
            closeLightbox();
        }

    });

});