

// Select all sections
const sections = document.querySelectorAll(".section");

// Add reveal animation when scrolling
const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.15
});

// Observe each section
sections.forEach((section) => {
    section.classList.add("reveal");
    observer.observe(section);
});
