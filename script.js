
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});

// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});

// AUTOMATIC COPYRIGHT YEAR

const currentYear = document.getElementById("currentYear");

currentYear.textContent = new Date().getFullYear();



// CONTACT FORM TO WHATSAPP

const  contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value;
        const message = document.getElementById("message").value.trim();

        const whatsappNumber = "27717297593";

        const whatsappMessage =
            "Hello Blessings ArtHub!\n\n" +
            "I have a new enquiry from your website.\n\n" +
            "Name: " + name + "\n" +
            "Email: " + email + "\n" +
            "Enquiry Type: " + subject + "\n" +
            "Message: " + message;

        const whatsappURL =
            "https://wa.me/" + whatsappNumber +
            "?text=" + encodeURIComponent(whatsappMessage);

        window.open(whatsappURL, "_blank");

    });

}

// AUTOMATIC VIDEO PLAY AND PAUSE ON SCROLL

const videos = document.querySelectorAll(".video-showcase video");

const videoObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {
        const video = entry.target;

        if (entry.isIntersecting) {

            // Pause all other videos
            videos.forEach((otherVideo) => {
                if (otherVideo !== video) {
                    otherVideo.pause();
                }
            });

            // Play the video in view
            video.play().catch((error) => {
                console.log("Video playback needs user interaction:", error);
            });

        } else {
            // Pause when the video leaves the screen
            video.pause();
        }

    });

}, {
    threshold: 0.5
});

// Watch each video
videos.forEach((video) => {
    videoObserver.observe(video);
});
