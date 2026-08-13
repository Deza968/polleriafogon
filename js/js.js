document.addEventListener("DOMContentLoaded", () => {

    /* =========================================
       MENÚ MOBILE
    ========================================== */

    const menuButton = document.getElementById("menuButton");
    const nav = document.getElementById("nav");

    menuButton.addEventListener("click", () => {

        nav.classList.toggle("open");

        const icon = menuButton.querySelector(".material-symbols-outlined");

        if (nav.classList.contains("open")) {
            icon.textContent = "close";
        } else {
            icon.textContent = "menu";
        }

    });


    /* =========================================
       CERRAR MENÚ AL HACER CLICK
    ========================================== */

    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            nav.classList.remove("open");

            const icon =
                menuButton.querySelector(".material-symbols-outlined");

            icon.textContent = "menu";

        });

    });


    /* =========================================
       CATEGORÍAS DE PRODUCTOS
    ========================================== */

    const categories =
        document.querySelectorAll(".category");

    const products =
        document.querySelectorAll(".product-card");


    categories.forEach(category => {

        category.addEventListener("click", () => {

            categories.forEach(item => {
                item.classList.remove("active");
            });

            category.classList.add("active");

            const selectedCategory =
                category.dataset.category;


            products.forEach(product => {

                const productCategory =
                    product.dataset.category;


                if (
                    productCategory === selectedCategory
                ) {

                    product.style.display = "block";

                } else {

                    product.style.display = "none";

                }

            });

        });

    });


    /* =========================================
       HEADER AL HACER SCROLL
    ========================================== */

    const header =
        document.getElementById("header");


    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {

            header.style.background =
                "rgba(0, 0, 0, 0.98)";

        } else {

            header.style.background =
                "rgba(5, 5, 5, 0.96)";

        }

    });


    /* =========================================
       NAVEGACIÓN ACTIVA
    ========================================== */

    const sections =
        document.querySelectorAll("section[id]");


    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 150;

            const sectionHeight =
                section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight
            ) {

                current = section.getAttribute("id");

            }

        });


        navLinks.forEach(link => {

            link.classList.remove("active");

            if (
                link.getAttribute("href") ===
                `#${current}`
            ) {

                link.classList.add("active");

            }

        });

    });

    /* =========================================
       CARRUSEL DEL HERO
    ========================================== */

    const slides = document.querySelectorAll(".hero-slide");
    const dots = document.querySelectorAll(".hero-dots .dot");

    let currentSlide = 0;
    let carouselTimer = null;

    function showSlide(index) {

        currentSlide = index;

        slides.forEach((slide, i) => {

            slide.classList.toggle("active", i === currentSlide);

        });

        dots.forEach((dot, i) => {

            dot.classList.toggle("active", i === currentSlide);

        });

    }

    function nextSlide() {

        showSlide((currentSlide + 1) % slides.length);

    }

    function restartCarousel() {

        clearInterval(carouselTimer);

        carouselTimer = setInterval(nextSlide, 5000);

    }

    dots.forEach((dot, i) => {

        dot.addEventListener("click", () => {

            showSlide(i);

            restartCarousel();

        });

    });

    showSlide(0);

    restartCarousel();

});