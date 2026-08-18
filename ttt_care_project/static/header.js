document.addEventListener("DOMContentLoaded", () => {
    const mobileMenuBtn = document.getElementById("mobile-menu");
    const navLinks = document.getElementById("nav-links");
    const themeBtn = document.getElementById("theme-btn");

    // 1. Mobile Menu Toggle (Bars to Xmark icon switch & menu slide)
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener("click", () => {
            navLinks.classList.toggle("active");
            const icon = mobileMenuBtn.querySelector("i");
            if (navLinks.classList.contains("active")) {
                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");
            } else {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }
        });
    }

    // 2. International Theme Toggle (Light & Dark Mode with LocalStorage memory)
    if (themeBtn) {
        const savedTheme = localStorage.getItem("theme") || "light";
        document.documentElement.setAttribute("data-theme", savedTheme);

        themeBtn.addEventListener("click", () => {
            const currentTheme = document.documentElement.getAttribute("data-theme");
            const newTheme = currentTheme === "dark" ? "light" : "dark";
            
            document.documentElement.setAttribute("data-theme", newTheme);
            localStorage.setItem("theme", newTheme);
        });
    }

    // 3. Mobile Mega Menu & Dropdown Accordion Handling
    const dropdownBtns = document.querySelectorAll(".dropdown-btn");
    dropdownBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            // Mobile/Tablet view-e click korle dropdown open hobe
            if (window.innerWidth <= 991) {
                e.preventDefault();
                const parentDropdown = btn.closest(".dropdown");
                
                // Onno sob open dropdown bondho kore dibe
                document.querySelectorAll(".dropdown").forEach(item => {
                    if (item !== parentDropdown) {
                        item.classList.remove("open");
                    }
                });

                parentDropdown.classList.toggle("open");
            }
        });
    });
});