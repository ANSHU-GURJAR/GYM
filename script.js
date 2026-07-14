/**
 * VORTEX PLATFORM CORE FUNCTIONAL MATRIX
 * Vanilla JavaScript Implementations for Premium UI Modules
 */

document.addEventListener("DOMContentLoaded", () => {
    initPreloader();
    initCustomCursorGlow();
    initStickyNavbar();
    initMobileMenu();
    initScrollProgressBar();
    initTypingEffect();
    initCounters();
    initScrollReveal();
    initFaqAccordion();
    initNewsletterPopup();
    initBackToTop();
});

// 1. ANIMATED LOADER ENGINE
function initPreloader() {
    const preloader = document.getElementById("preloader");
    const loaderBar = document.getElementById("loaderBar");
    const loaderPercent = document.getElementById("loaderPercent");
    
    let currentPercent = 0;
    const interval = setInterval(() => {
        currentPercent += Math.floor(Math.random() * 12) + 4;
        if (currentPercent >= 100) {
            currentPercent = 100;
            clearInterval(interval);
            setTimeout(() => {
                preloader.classList.add("fade-out");
            }, 400);
        }
        loaderBar.style.width = `${currentPercent}%`;
        loaderPercent.textContent = `${currentPercent}%`;
    }, 60);
}

// 2. CURSOR FOLLOW GLOW EFFECT
function initCustomCursorGlow() {
    const glow = document.getElementById("cursorGlow");
    window.addEventListener("mousemove", (e) => {
        // Smoothly position tracking glow circle background element
        glow.style.left = `${e.clientX}px`;
        glow.style.top = `${e.clientY}px`;
    });
}

// 3. STICKY NAV RECONFIGURATION LOGIC
function initStickyNavbar() {
    const header = document.getElementById("mainHeader");
    const links = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section");

    window.addEventListener("scroll", () => {
        // Sticky class activation node
        if (window.scrollY > 50) {
            header.classList.add("sticky");
        } else {
            header.classList.remove("sticky");
        }

        // Active Link Highlighting on Scroll Context
        let currentSectionId = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 160;
            if (window.scrollY >= sectionTop) {
                currentSectionId = section.getAttribute("id");
            }
        });

        links.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    });
}

// 4. MOBILE MENU TRANSITION CONTROLS
function initMobileMenu() {
    const toggle = document.getElementById("menuToggle");
    const menu = document.getElementById("navMenu");
    const links = document.querySelectorAll(".nav-link");

    toggle.addEventListener("click", () => {
        menu.classList.toggle("open");
        toggle.classList.toggle("active");
    });

    links.forEach(link => {
        link.addEventListener("click", () => {
            menu.classList.remove("open");
            toggle.classList.remove("active");
        });
    });
}

// 5. SCROLL PROGRESS INDICATOR MONITOR
function initScrollProgressBar() {
    const progress = document.getElementById("scrollProgress");
    window.addEventListener("scroll", () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progress.style.width = `${scrolled}%`;
    });
}

// 6. TYPING EFFECT CORE SIMULATOR
function initTypingEffect() {
    const target = document.getElementById("typingElement");
    const phrases = ["MINDSET.", "PERFORMANCE.", "LIMITS.", "EVOLUTION."];
    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;

    function type() {
        const currentText = phrases[phraseIdx];
        if (isDeleting) {
            target.textContent = currentText.substring(0, charIdx - 1);
            charIdx--;
        } else {
            target.textContent = currentText.substring(0, charIdx + 1);
            charIdx++;
        }

        let typeSpeed = isDeleting ? 60 : 120;

        if (!isDeleting && charIdx === currentText.length) {
            typeSpeed = 2000; // Pause at completion point
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            phraseIdx = (phraseIdx + 1) % phrases.length;
            typeSpeed = 400;
        }

        setTimeout(type, typeSpeed);
    }
    setTimeout(type, 1000);
}

// 7. STATISTICAL INCREMENTAL COUNTER ENGINE
function initCounters() {
    const counters = document.querySelectorAll(".stat-number");
    const options = { threshold: 0.5, rootMargin: "0px" };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute("data-target"));
                let current = 0;
                const increment = target / 40; // Steps scale speed variable

                const updateCount = () => {
                    current += increment;
                    if (current < target) {
                        counter.textContent = Math.ceil(current) + "+";
                        setTimeout(updateCount, 25);
                    } else {
                        counter.textContent = target + "+";
                    }
                };
                updateCount();
                observer.unobserve(counter);
            }
        });
    }, options);

    counters.forEach(c => observer.observe(c));
}

// 8. SCROLL REVEAL INTERSECTION CONTROLLER
function initScrollReveal() {
    const elements = document.querySelectorAll(".scroll-reveal");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
            }
        });
    }, { threshold: 0.15 });

    elements.forEach(el => observer.observe(el));
}

// 9. ACCORDION CONTROLLER ACTION MODULE
function initFaqAccordion() {
    const headers = document.querySelectorAll(".accordion-header");
    headers.forEach(header => {
        header.addEventListener("click", () => {
            const item = header.parentElement;
            const body = item.querySelector(".accordion-body");
            
            if (item.classList.contains("open")) {
                body.style.maxHeight = null;
                item.classList.remove("open");
            } else {
                // Close alternate open elements cleanly
                document.querySelectorAll(".accordion-item.open").forEach(openItem => {
                    openItem.querySelector(".accordion-body").style.maxHeight = null;
                    openItem.classList.remove("open");
                });
                body.style.maxHeight = body.scrollHeight + "px";
                item.classList.add("open");
            }
        });
    });
}

// 10. MULTI MODE FITNESS CALCULATORS
function switchCalc(calcType) {
    document.querySelectorAll(".calc-module").forEach(m => m.classList.remove("active"));
    document.querySelectorAll(".calc-tab-btn").forEach(b => b.classList.remove("active"));
    
    document.getElementById(`calc-${calcType}`).classList.add("active");
    event.currentTarget.classList.add("active");
}

function calculateBMI() {
    const h = parseFloat(document.getElementById("bmi-height").value) / 100;
    const w = parseFloat(document.getElementById("bmi-weight").value);
    const display = document.getElementById("bmi-result");
    
    if (!h || !w) return display.textContent = "Please provide accurate measurements input metric data.";
    
    const bmi = (w / (h * h)).toFixed(1);
    let cat = "";
    let tips = "";
    
    if (bmi < 18.5) { cat = "Underconditioned Scale"; tips = "Increase clean complex calorie variables and hyper-load progressive mechanical compound volume."; }
    else if (bmi < 25) { cat = "Optimal Aesthetic Baseline"; tips = "Maintain performance parameters. Ensure adequate amino loading for baseline muscle synthesis."; }
    else if (bmi < 30) { cat = "Over-conditioned Threshold"; tips = "Incorporate focused metabolic HIIT bursts and implement clean 15% caloric macro deficit curves."; }
    else { cat = "Adipose Structural Danger Alert"; tips = "Immediate lipid reduction strategy mandatory. Restructure anaerobic metabolic balance programs."; }

    display.innerHTML = `<strong>Your Measured BMI Score: ${bmi}</strong> [${cat}]<br><small style="display:block; margin-top:6px;">Advice Core Node: ${tips}</small>`;
}

function calculateCalories() {
    const age = parseInt(document.getElementById("cal-age").value);
    const weight = parseFloat(document.getElementById("cal-weight").value);
    const height = parseFloat(document.getElementById("cal-height").value);
    const act = parseFloat(document.getElementById("cal-activity").value);
    const display = document.getElementById("calories-result");

    if (!age || !weight || !height) return display.textContent = "Complete all demographic variable cells first.";

    // Harris-Benedict Formula implementation framework
    const bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    const tdee = Math.ceil(bmr * act);

    display.innerHTML = `<strong>Basal Metabolic Core: ${Math.ceil(bmr)} Kcal</strong><br><strong>Total Maintenance Expenditure (TDEE): ${tdee} Kcal/day</strong>`;
}

function calculateProtein() {
    const w = parseFloat(document.getElementById("prot-weight").value);
    const factor = parseFloat(document.getElementById("prot-goal").value);
    const display = document.getElementById("protein-result");

    if (!w) return display.textContent = "Input exact cellular mass data weight points.";
    const totalProt = Math.ceil(w * factor);
    display.innerHTML = `<strong>Target Optimal Clean Protein Allocation: ${totalProt} Grams / Daily Cycle</strong>`;
}

function calculateWater() {
    const w = parseFloat(document.getElementById("water-weight").value);
    const time = parseFloat(document.getElementById("water-time").value);
    const display = document.getElementById("water-result");

    if (!w || !time) return display.textContent = "Provide active fluid loss metrics.";
    const baseFluid = (w * 35); // ml rule metrics
    const exerciseFluid = ((time / 30) * 350);
    const totalLiters = ((baseFluid + exerciseFluid) / 1000).toFixed(2);

    display.innerHTML = `<strong>Required Structural Daily Hydration Volume: ${totalLiters} Liters Fluid</strong>`;
}

// 11. DYNAMIC GALLERY SORTING MATRIX
const filterButtons = document.querySelectorAll(".filter-btn");
if (filterButtons.length > 0) {
    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const filterClass = btn.getAttribute("data-filter");
            document.querySelectorAll(".gallery-item").forEach(item => {
                if (filterClass === "all" || item.getAttribute("data-category") === filterClass) {
                    item.style.display = "flex";
                } else {
                    item.style.display = "none";
                }
            });
        });
    });
}

// LIGHTBOX FUNCTIONAL TRIGGER
function openLightbox(titleText) {
    const overlay = document.getElementById("lightboxOverlay");
    document.getElementById("lightboxTitle").textContent = titleText;
    overlay.style.display = "flex";
}
function closeLightbox() {
    document.getElementById("lightboxOverlay").style.display = "none";
}

// 12. MANUAL TESTIMONIAL SLIDER MATRIX
let slideIndex = 0;
function showSlides(n) {
    const slides = document.querySelectorAll(".testimonial-slide");
    if (slides.length === 0) return;
    if (n >= slides.length) slideIndex = 0;
    if (n < 0) slideIndex = slides.length - 1;
    
    slides.forEach(s => s.classList.remove("active"));
    slides[slideIndex].classList.add("active");
}
function nextSlide() { slideIndex++; showSlides(slideIndex); }
function prevSlide() { slideIndex--; showSlides(slideIndex); }

// Auto Rotation Loop
setInterval(() => {
    slideIndex++;
    showSlides(slideIndex);
}, 6000);

// 13. TIME CONSTRAINED POPUP & NEWSLETTER LOGS
function initNewsletterPopup() {
    const popup = document.getElementById("newsPopup");
    if (!popup) return;
    setTimeout(() => {
        popup.style.display = "flex";
    }, 4000); // Launches 4 seconds post entry sequence completion
}
function closePopup() {
    document.getElementById("newsPopup").style.display = "none";
}
function subscribeNewsletter() {
    const mail = document.getElementById("newsEmail").value;
    if (mail) {
        alert(`Communication Node established successfully. Added address: ${mail}`);
        document.getElementById("newsEmail").value = "";
    } else {
        alert("Please append a valid communication node destination string.");
    }
}

// 14. THEME TOGGLE (DARK <=> LIGHT ENGINE)
const themeBtn = document.getElementById("themeToggle");
if (themeBtn) {
    themeBtn.addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute("data-theme");
        if (currentTheme === "light") {
            document.documentElement.removeAttribute("data-theme");
        } else {
            document.documentElement.setAttribute("data-theme", "light");
        }
    });
}

// 15. BACK TO TOP FUNCTIONAL BUTTON CONTROLS
function initBackToTop() {
    const btt = document.getElementById("backToTop");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            btt.style.display = "flex";
        } else {
            btt.style.display = "none";
        }
    });
    btt.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}