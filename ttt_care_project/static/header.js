/**
 * --------------------------------------------------------------------------
 * TTT CARE - Global Header & Navigation Controller (Pro Edition)
 * Author: Technical Architecture Team
 * Description: Scroll glassmorphism, mobile drawer, theme memory, search modal, & mouse glow.
 * --------------------------------------------------------------------------
 */

document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Sticky Header Scroll Effect (Glassmorphism on Scroll)
    const headerMain = document.querySelector(".header-main");
    
    window.addEventListener("scroll", () => {
        if (window.scrollY > 40) {
            headerMain.classList.add("scrolled");
        } else {
            headerMain.classList.remove("scrolled");
        }
    });

    // 2. Mobile Hamburger Menu Toggle & Outside Click Handler
    const mobileMenu = document.getElementById("mobile-menu");
    const navLinks = document.getElementById("nav-links");

    if (mobileMenu && navLinks) {
        mobileMenu.addEventListener("click", (event) => {
            event.stopPropagation();
            navLinks.classList.toggle("active");
            
            const icon = mobileMenu.querySelector("i");
            if (icon) {
                icon.classList.toggle("fa-bars");
                icon.classList.toggle("fa-xmark");
            }
        });

        // Close mobile drawer when clicking outside
        document.addEventListener("click", (event) => {
            if (!navLinks.contains(event.target) && !mobileMenu.contains(event.target)) {
                navLinks.classList.remove("active");
                const icon = mobileMenu.querySelector("i");
                if (icon) {
                    icon.classList.add("fa-bars");
                    icon.classList.remove("fa-xmark");
                }
            }
        });
    }

    // 3. Mobile Dropdown Sub-menu Management
    const dropdowns = document.querySelectorAll(".dropdown");
    
    dropdowns.forEach((dropdown) => {
        const toggleBtn = dropdown.querySelector(".dropdown-toggle");
        
        if (toggleBtn) {
            toggleBtn.addEventListener("click", (event) => {
                if (window.innerWidth <= 1024) {
                    event.preventDefault();
                    dropdown.classList.toggle("open");
                }
            });
        }
    });

    // 4. Pro-Level Light / Dark Theme Switcher with Persistent Storage
    const themeBtn = document.getElementById("theme-btn");
    const htmlElement = document.documentElement;

    const savedTheme = localStorage.getItem("ttt_care_theme") || "light";
    htmlElement.setAttribute("data-theme", savedTheme);

    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            const currentTheme = htmlElement.getAttribute("data-theme");
            const newTheme = currentTheme === "light" ? "dark" : "light";
            
            htmlElement.setAttribute("data-theme", newTheme);
            localStorage.setItem("ttt_care_theme", newTheme);
        });
    }

    // 5. Live Search Modal Open/Close Functionality
    const searchBtn = document.getElementById("search-btn");
    const searchModal = document.getElementById("search-modal");
    const closeSearch = document.getElementById("close-search");
    const searchInput = document.getElementById("search-input");

    if (searchBtn && searchModal) {
        searchBtn.addEventListener("click", () => {
            searchModal.classList.add("active");
            if (searchInput) {
                searchInput.focus();
            }
        });

        const closeModalFunc = () => {
            searchModal.classList.remove("active");
        };

        if (closeSearch) {
            closeSearch.addEventListener("click", closeModalFunc);
        }

        searchModal.addEventListener("click", (e) => {
            if (e.target === searchModal) {
                closeModalFunc();
            }
        });

        // Close on pressing 'Escape' key
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                searchModal.classList.remove("active");
                if (navLinks) {
                    navLinks.classList.remove("active");
                }
            }
        });
    }

    // 6. Dynamic Mouse Move Glow Effect for Buttons (`mouse-glow-btn`)
    const glowButtons = document.querySelectorAll(".mouse-glow-btn");

    glowButtons.forEach(button => {
        button.addEventListener("mousemove", (e) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            button.style.setProperty("--x", `${x}px`);
            button.style.setProperty("--y", `${y}px`);
        });
    });

});