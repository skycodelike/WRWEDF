/* =========================================================
   WRWEDF - GLOBAL RESPONSIVE ENHANCEMENTS
   1. Injects & controls mobile hamburger toggle for shared header
   2. Adjusts Hero Carousel gap & card scroll width on resize
   3. Keeps bounce text responsive across screen widths
   ========================================================= */

(function () {
    "use strict";

    /* -----------------------------------------
       1. Mobile Navbar Toggle (Works with dynamic #header)
       ----------------------------------------- */
    function setupMobileHeader() {
        const headerContainer = document.querySelector(".header-contener");
        if (!headerContainer || headerContainer.querySelector(".mobile-menu-toggle")) return;

        const toggleBtn = document.createElement("button");
        toggleBtn.type = "button";
        toggleBtn.className = "mobile-menu-toggle";
        toggleBtn.setAttribute("aria-label", "Toggle navigation menu");
        toggleBtn.setAttribute("aria-expanded", "false");
        toggleBtn.innerHTML = "☰";

        const logo = headerContainer.querySelector(".header-logo");
        if (logo) {
            logo.insertAdjacentElement("afterend", toggleBtn);
        } else {
            headerContainer.prepend(toggleBtn);
        }

        toggleBtn.addEventListener("click", () => {
            const isOpen = headerContainer.classList.toggle("nav-open");
            toggleBtn.innerHTML = isOpen ? "✕" : "☰";
            toggleBtn.setAttribute("aria-expanded", String(isOpen));
        });

        // Close menu when a link is tapped on mobile
        headerContainer.querySelectorAll(".header-list").forEach((link) => {
            link.addEventListener("click", () => {
                if (window.innerWidth <= 900) {
                    headerContainer.classList.remove("nav-open");
                    toggleBtn.innerHTML = "☰";
                    toggleBtn.setAttribute("aria-expanded", "false");
                }
            });
        });

        // Reset menu state when resizing back to desktop
        window.addEventListener("resize", () => {
            if (window.innerWidth > 900 && headerContainer.classList.contains("nav-open")) {
                headerContainer.classList.remove("nav-open");
                toggleBtn.innerHTML = "☰";
                toggleBtn.setAttribute("aria-expanded", "false");
            }
        });
    }

    // Watch #header because main.js loads components/header.html asynchronously via fetch()
    function watchHeaderInjection() {
        const headerHost = document.getElementById("header");
        if (!headerHost) {
            setupMobileHeader();
            return;
        }

        setupMobileHeader();

        const observer = new MutationObserver(() => {
            setupMobileHeader();
        });

        observer.observe(headerHost, { childList: true, subtree: true });
    }

    /* -----------------------------------------
       2. Responsive Carousel Resize & Touch Swipe
       ----------------------------------------- */
    function setupResponsiveCarousel() {
        const track = document.getElementById("HCJSS01-code-demo-track");
        const viewport = document.getElementById("HCJSS01-code-demo-viewport");
        const leftBtn = document.querySelector(".HCJSS01-code-demo-left");
        const rightBtn = document.querySelector(".HCJSS01-code-demo-right");

        if (!track || !viewport) return;

        // Reset transform cleanly on screen resize so cards never get stuck mid-slide
        window.addEventListener("resize", () => {
            track.style.transition = "none";
            track.style.transform = "translateX(0)";
        });

        // Enable mobile touch swipe left/right on carousel
        let touchStartX = 0;
        let touchEndX = 0;

        viewport.addEventListener("touchstart", (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        viewport.addEventListener("touchend", (e) => {
            touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 40) {
                if (diff > 0) {
                    rightBtn?.click();
                } else {
                    leftBtn?.click();
                }
            }
        }, { passive: true });
    }

    /* -----------------------------------------
       3. Initialize on DOM Ready
       ----------------------------------------- */
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => {
            watchHeaderInjection();
            setupResponsiveCarousel();
        });
    } else {
        watchHeaderInjection();
        setupResponsiveCarousel();
    }
})();
