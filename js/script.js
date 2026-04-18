// Slider functionality for Home Page
let slideIndex = 0;
const slides = document.getElementsByClassName("slide");

function showSlides() {
    if (!slides.length) return; // Only run on pages with slider
    
    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    
    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }
    
    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 5000); // Change image every 5 seconds
}

function changeSlide(n) {
    if (!slides.length) return;
    
    slideIndex += n;
    
    if (slideIndex > slides.length) slideIndex = 1;
    if (slideIndex < 1) slideIndex = slides.length;
    
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    
    slides[slideIndex - 1].style.display = "block";
}

// Start auto slider
document.addEventListener("DOMContentLoaded", () => {
    if(slides.length > 0) {
        // Init logic, hide all but first
        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }
        slides[0].style.display = "block";
        slideIndex = 1;
        // Start autoplay
        setTimeout(showSlides, 5000);
    }
});


// Form validation functionality for Contact Page
function validateForm() {
    let isValid = true;
    
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    
    // Reset errors
    document.getElementById('nameError').innerText = '';
    document.getElementById('emailError').innerText = '';
    document.getElementById('messageError').innerText = '';
    
    // Validate Name
    if (name && name.value.trim() === '') {
        document.getElementById('nameError').innerText = 'Please enter your name.';
        isValid = false;
    }
    
    // Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && email.value.trim() === '') {
        document.getElementById('emailError').innerText = 'Please enter your email address.';
        isValid = false;
    } else if (email && !emailRegex.test(email.value)) {
        document.getElementById('emailError').innerText = 'Please enter a valid email address.';
        isValid = false;
    }
    
    // Validate Message
    if (message && message.value.trim() === '') {
        document.getElementById('messageError').innerText = 'Please enter a message.';
        isValid = false;
    }
    
    if (isValid) {
        alert("Thanks for contacting TechNova! Your message has been validated and sent.");
        // Normally this would submit, but we prevent default or return true
    }
    
    return isValid;
}
