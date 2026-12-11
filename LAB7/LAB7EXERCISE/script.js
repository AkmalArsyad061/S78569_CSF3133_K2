document.addEventListener("DOMContentLoaded", () => {
    /* =========================================================
       1. Top Scroll Progress Bar & Active Side Nav Highlighting
       ========================================================= */
    const scrollProgressBar = document.getElementById("scrollProgressBar");
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {
        // Update top reading progress bar
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        scrollProgressBar.style.width = `${scrollPercent}%`;

        // Highlight active section in side navigation
        let currentSectionId = "";
        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 160;
            if (scrollTop >= sectionTop) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    });

    /* =========================================================
       2. Mobile Side Navigation Drawer Toggle
       ========================================================= */
    const mobileNavToggle = document.getElementById("mobileNavToggle");
    const sideNav = document.getElementById("sideNav");

    mobileNavToggle.addEventListener("click", () => {
        sideNav.classList.toggle("open");
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            sideNav.classList.remove("open");
        });
    });

    /* =========================================================
       3. Automatic Slideshow with Manual Controls
       ========================================================= */
    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");
    const prevBtn = document.getElementById("prevSlide");
    const nextBtn = document.getElementById("nextSlide");
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        if (index >= slides.length) currentSlide = 0;
        else if (index < 0) currentSlide = slides.length - 1;
        else currentSlide = index;

        slides.forEach((slide) => (slide.style.display = "none"));
        dots.forEach((dot) => dot.classList.remove("active"));

        slides[currentSlide].style.display = "block";
        dots[currentSlide].classList.add("active");
    }

    function startAutoSlideshow() {
        clearInterval(slideInterval);
        slideInterval = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 4000);
    }

    prevBtn.addEventListener("click", () => {
        showSlide(currentSlide - 1);
        startAutoSlideshow();
    });

    nextBtn.addEventListener("click", () => {
        showSlide(currentSlide + 1);
        startAutoSlideshow();
    });

    dots.forEach((dot) => {
        dot.addEventListener("click", () => {
            const index = parseInt(dot.getAttribute("data-index"), 10);
            showSlide(index);
            startAutoSlideshow();
        });
    });

    // Initialize slideshow
    showSlide(0);
    startAutoSlideshow();

    /* =========================================================
       4. Animated Skill & Project Progress Bars
       ========================================================= */
    const progressFills = document.querySelectorAll(".progress-fill");
    const skillPercents = document.querySelectorAll(".skill-percent");
    const animateBarsBtn = document.getElementById("animateBarsBtn");

    function animateProgressBars() {
        progressFills.forEach((bar) => {
            bar.style.width = "0%";
            const target = bar.getAttribute("data-target");
            setTimeout(() => {
                bar.style.width = `${target}%`;
            }, 100);
        });

        skillPercents.forEach((label) => {
            const target = parseInt(label.getAttribute("data-target"), 10);
            let count = 0;
            const step = Math.ceil(target / 30);
            const counter = setInterval(() => {
                count += step;
                if (count >= target) {
                    label.textContent = `${target}%`;
                    clearInterval(counter);
                } else {
                    label.textContent = `${count}%`;
                }
            }, 30);
        });
    }

    animateBarsBtn.addEventListener("click", animateProgressBars);
    animateProgressBars();

    /* =========================================================
       5. Collapsible Accordion Section
       ========================================================= */
    const accordionHeaders = document.querySelectorAll(".accordion-header");

    accordionHeaders.forEach((header) => {
        header.addEventListener("click", () => {
            const item = header.parentElement;
            const isOpen = item.classList.contains("active");

            // Close all accordion items first for clean UX
            document.querySelectorAll(".accordion-item").forEach((el) => {
                el.classList.remove("active");
            });

            if (!isOpen) {
                item.classList.add("active");
            }
        });
    });

    /* =========================================================
       6. Login / Sign-Up Form Toggle & Submission Handler
       ========================================================= */
    const loginTab = document.getElementById("loginTab");
    const signupTab = document.getElementById("signupTab");
    const nameGroup = document.getElementById("nameGroup");
    const formTitle = document.getElementById("formTitle");
    const formSubtitle = document.getElementById("formSubtitle");
    const formSubmitBtn = document.getElementById("formSubmitBtn");
    const authForm = document.getElementById("authForm");
    const formFeedback = document.getElementById("formFeedback");
    let isSignupMode = false;

    loginTab.addEventListener("click", () => {
        isSignupMode = false;
        loginTab.classList.add("active");
        signupTab.classList.remove("active");
        nameGroup.classList.add("hidden");
        formTitle.textContent = "Welcome Back";
        formSubtitle.textContent = "Sign in to access project files and client previews.";
        formSubmitBtn.textContent = "Sign In";
        formFeedback.textContent = "";
    });

    signupTab.addEventListener("click", () => {
        isSignupMode = true;
        signupTab.classList.add("active");
        loginTab.classList.remove("active");
        nameGroup.classList.remove("hidden");
        formTitle.textContent = "Create an Account";
        formSubtitle.textContent = "Join Horizon Studio to collaborate on interactive web builds.";
        formSubmitBtn.textContent = "Sign Up";
        formFeedback.textContent = "";
    });

    authForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("email").value;
        if (isSignupMode) {
            const name = document.getElementById("fullName").value || "Member";
            formFeedback.textContent = `Account created for ${name} (${email})!`;
        } else {
            formFeedback.textContent = `Signed in successfully as ${email}!`;
        }
        authForm.reset();
    });
});
