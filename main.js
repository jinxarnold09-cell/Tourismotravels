/* ==========================================
   TOURISMO TRAVELS - PREMIUM MAIN.JS
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================
       PRELOADER
    ========================== */

    const preloader = document.querySelector(".preloader");

    window.addEventListener("load", () => {

        setTimeout(() => {

            preloader.style.opacity = "0";
            preloader.style.visibility = "hidden";

        }, 1200);

    });

    /* ==========================
       SWIPER COVERFLOW
    ========================== */

    const swiper = new Swiper(".destination-slider", {

        effect: "coverflow",

        grabCursor: true,

        centeredSlides: true,

        loop: true,

        slidesPerView: "auto",

        speed: 1000,

        coverflowEffect: {
            rotate: 0,
            stretch: 0,
            depth: 180,
            modifier: 2,
            slideShadows: false,
            scale: 0.85
        },

        autoplay: {
            delay: 3500,
            disableOnInteraction: false
        }

    });

    /* ==========================
       MOBILE MENU
    ========================== */

    const menuBtn = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    menuBtn?.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        menuBtn.classList.toggle("active");

    });

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

        });

    });

    /* ==========================
       GLASS NAVBAR SCROLL
    ========================== */

    const header = document.querySelector(".header");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {

            header.style.top = "10px";

        } else {

            header.style.top = "25px";

        }

    });

    /* ==========================
       SMOOTH SCROLL
    ========================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(
                this.getAttribute("href")
            );

            if (target) {

                e.preventDefault();

                window.scrollTo({
                    top: target.offsetTop - 100,
                    behavior: "smooth"
                });

            }

        });

    });

    /* ==========================
       ACTIVE NAVIGATION
    ========================== */

    const sections = document.querySelectorAll("section[id]");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const top = section.offsetTop - 150;
            const height = section.offsetHeight;

            if (
                window.scrollY >= top &&
                window.scrollY < top + height
            ) {
                current = section.getAttribute("id");
            }

        });

        document.querySelectorAll(".nav-links a")
            .forEach(link => {

                link.classList.remove("active-link");

                if (
                    link.getAttribute("href") === "#" + current
                ) {
                    link.classList.add("active-link");
                }

            });

    });

    /* ==========================
       BOOKING MODAL
    ========================== */

    const bookingModal =
        document.getElementById("bookingModal");

    const checkoutModal =
        document.getElementById("checkoutModal");

    const successModal =
        document.getElementById("successModal");

    const packageInput =
        document.getElementById("packageName");

    const checkoutPackage =
        document.getElementById("checkoutPackage");

    const checkoutPrice =
        document.getElementById("checkoutPrice");

    let selectedPackage = "";
    let selectedPrice = "";

    document.querySelectorAll(".book-btn")
        .forEach(button => {

            button.addEventListener("click", () => {

                selectedPackage =
                    button.dataset.package;

                selectedPrice =
                    button.dataset.price;

                packageInput.value =
                    selectedPackage;

                bookingModal.style.display =
                    "flex";

                document.body.style.overflow =
                    "hidden";

            });

        });

    /* ==========================
       CLOSE MODALS
    ========================== */

    document.querySelectorAll(".close-modal")
        .forEach(closeBtn => {

            closeBtn.addEventListener("click",
                closeAllModals);

        });

    function closeAllModals() {

        bookingModal.style.display = "none";
        checkoutModal.style.display = "none";
        successModal.style.display = "none";

        document.body.style.overflow =
            "auto";
    }

    window.addEventListener("click", e => {

        if (
            e.target === bookingModal ||
            e.target === checkoutModal ||
            e.target === successModal
        ) {

            closeAllModals();

        }

    });

    /* ==========================
       BOOKING FORM
    ========================== */

    const bookingForm =
        document.getElementById("bookingForm");

    bookingForm?.addEventListener("submit",
        e => {

            e.preventDefault();

            bookingModal.style.display =
                "none";

            checkoutPackage.textContent =
                selectedPackage;

            checkoutPrice.textContent =
                "₹" +
                Number(selectedPrice)
                .toLocaleString("en-IN");

            checkoutModal.style.display =
                "flex";

        });

    /* ==========================
       PAYMENT FLOW
    ========================== */

    const payNow =
        document.getElementById("payNow");

    payNow?.addEventListener("click", () => {

        payNow.disabled = true;

        payNow.innerHTML =
            '<i class="fas fa-spinner fa-spin"></i> Processing Payment';

        setTimeout(() => {

            checkoutModal.style.display =
                "none";

            successModal.style.display =
                "flex";

            createConfetti();

        }, 2500);

    });

    /* ==========================
       SUCCESS AUTO CLOSE
    ========================== */

    successModal?.addEventListener("click",
        () => {

            successModal.style.display =
                "none";

            document.body.style.overflow =
                "auto";

            location.reload();

        });

    /* ==========================
       CONTACT FORM
    ========================== */

    const contactForm =
        document.querySelector(".contact-form");

    contactForm?.addEventListener("submit",
        e => {

            e.preventDefault();

            const button =
                contactForm.querySelector("button");

            button.innerHTML =
                "Sending...";

            setTimeout(() => {

                button.innerHTML =
                    "Inquiry Sent ✓";

                contactForm.reset();

            }, 1800);

        });

    /* ==========================
       COUNTER ANIMATION
    ========================== */

    const counters =
        document.querySelectorAll(".trust-card h2");

    const counterObserver =
        new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    const counter =
                        entry.target;

                    const targetText =
                        counter.innerText;

                    const target =
                        parseInt(
                            targetText.replace(/\D/g, "")
                        );

                    if (!target) return;

                    let count = 0;

                    const increment =
                        target / 50;

                    const update = () => {

                        count += increment;

                        if (count < target) {

                            counter.innerText =
                                Math.ceil(count) + "+";

                            requestAnimationFrame(update);

                        } else {

                            counter.innerText =
                                targetText;

                        }

                    };

                    update();

                    counterObserver.unobserve(
                        counter
                    );

                }

            });

        });

    counters.forEach(counter => {

        counterObserver.observe(counter);

    });

    /* ==========================
       REVEAL ANIMATION
    ========================== */

    const reveals =
        document.querySelectorAll(
            ".package-card, .why-card, .review-card, .gallery-grid img, .trust-card"
        );

    const revealObserver =
        new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "show-element"
                    );

                }

            });

        }, {
            threshold: .15
        });

    reveals.forEach(el => {

        el.style.opacity = "0";
        el.style.transform =
            "translateY(50px)";
        el.style.transition =
            "all .8s ease";

        revealObserver.observe(el);

    });

    /* ==========================
       PARALLAX HERO
    ========================== */

    const hero =
        document.querySelector(".hero");

    hero?.addEventListener("mousemove",
        e => {

            const x =
                (window.innerWidth / 2 -
                    e.pageX) / 50;

            const y =
                (window.innerHeight / 2 -
                    e.pageY) / 50;

            hero.style.backgroundPosition =
                `${50 + x}% ${50 + y}%`;

        });

    /* ==========================
       DESTINATION CARD HOVER
    ========================== */

    document
        .querySelectorAll(".destination-card")
        .forEach(card => {

            card.addEventListener("mousemove",
                e => {

                    const rect =
                        card.getBoundingClientRect();

                    const x =
                        e.clientX - rect.left;

                    const y =
                        e.clientY - rect.top;

                    card.style.transform =
                        `rotateY(${(x - rect.width / 2) / 25}deg)
                         rotateX(${-(y - rect.height / 2) / 25}deg)`;

                });

            card.addEventListener("mouseleave",
                () => {

                    card.style.transform =
                        "rotateY(0) rotateX(0)";

                });

        });

    /* ==========================
       CONFETTI EFFECT
    ========================== */

    function createConfetti() {

        for (let i = 0; i < 80; i++) {

            const confetti =
                document.createElement("div");

            confetti.style.position =
                "fixed";

            confetti.style.width = "8px";
            confetti.style.height = "8px";

            confetti.style.background =
                Math.random() > 0.5
                    ? "#b8ff4f"
                    : "#7ceeff";

            confetti.style.left =
                Math.random() * 100 + "vw";

            confetti.style.top = "-10px";

            confetti.style.zIndex = "99999";

            confetti.style.borderRadius =
                "50%";

            document.body.appendChild(
                confetti
            );

            const duration =
                Math.random() * 3000 + 2000;

            confetti.animate([
                {
                    transform:
                        "translateY(0px) rotate(0deg)"
                },
                {
                    transform:
                        `translateY(${window.innerHeight + 100}px)
                         rotate(720deg)`
                }
            ], {
                duration: duration,
                easing: "linear"
            });

            setTimeout(() => {

                confetti.remove();

            }, duration);

        }

    }

    console.log(
        "🚀 Tourismo Travels Premium Website Loaded"
    );

});