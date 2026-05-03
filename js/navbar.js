/* =========================================
   navbar.js - Standalone Navbar Logic
   ========================================= */

window.initNavbar = function () {

    // --- Mobile Menu Toggle ---
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const mobileMenu = document.getElementById("mobileMenu");

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener("click", function (e) {
            e.stopPropagation();
            mobileMenu.classList.toggle("open");
            // Toggle Hamburger to X icon
            const iconPath = mobileMenuBtn.querySelector("path");
            if (mobileMenu.classList.contains("open")) {
                iconPath.setAttribute("d", "M6 18L18 6M6 6l12 12");
                mobileMenuBtn.setAttribute("aria-expanded", "true");
            } else {
                iconPath.setAttribute("d", "M4 6h16M4 12h16M4 18h16");
                mobileMenuBtn.setAttribute("aria-expanded", "false");
            }
        });

        // Close mobile menu when clicking outside
        document.addEventListener("click", function (e) {
            if (!mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                mobileMenu.classList.remove("open");
                const iconPath = mobileMenuBtn.querySelector("path");
                if (iconPath) {
                    iconPath.setAttribute("d", "M4 6h16M4 12h16M4 18h16");
                }
                mobileMenuBtn.setAttribute("aria-expanded", "false");
            }
        });

        // Close mobile menu on resize to desktop
        window.addEventListener("resize", function () {
            if (window.innerWidth >= 1024) {
                mobileMenu.classList.remove("open");
                const iconPath = mobileMenuBtn.querySelector("path");
                if (iconPath) {
                    iconPath.setAttribute("d", "M4 6h16M4 12h16M4 18h16");
                }
                mobileMenuBtn.setAttribute("aria-expanded", "false");
            }
        });
    }

    // --- Navbar Scroll Shadow ---
    const navbar = document.getElementById("navbar");
    if (navbar) {
        window.addEventListener("scroll", function () {
            if (window.scrollY > 10) {
                navbar.classList.add("shadow-md");
                navbar.classList.remove("shadow-sm");
            } else {
                navbar.classList.remove("shadow-md");
                navbar.classList.add("shadow-sm");
            }
        });
    }

};

// --- Accordion Function for Mobile (global for onclick) ---
function toggleAccordion(button) {
    const content = button.nextElementSibling;
    const arrow = button.querySelector("svg");
    if (!content) return;

    const isHidden = content.classList.contains("hidden");

    // Close other accordions
    document.querySelectorAll(".accordion-content").forEach(function (el) {
        if (el !== content) {
            el.classList.add("hidden");
            el.classList.remove("show");
            var otherArrow = el.previousElementSibling ? el.previousElementSibling.querySelector("svg") : null;
            if (otherArrow) otherArrow.classList.remove("rotate-180");
        }
    });

    // Toggle current
    if (isHidden) {
        content.classList.remove("hidden");
        setTimeout(function () {
            content.classList.add("show");
        }, 10);
        if (arrow) arrow.classList.add("rotate-180");
    } else {
        content.classList.remove("show");
        setTimeout(function () {
            content.classList.add("hidden");
        }, 300);
        if (arrow) arrow.classList.remove("rotate-180");
    }
}
