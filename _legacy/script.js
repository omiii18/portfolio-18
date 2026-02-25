// Import Firebase functions from CDN
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js";

// Initialize Lucide Icons
lucide.createIcons();

// Set Current Year in Footer
document.getElementById('year').textContent = new Date().getFullYear();

// Navbar Background on Scroll
const navbar = document.querySelector('nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('bg-background/90', 'shadow-lg');
        navbar.classList.remove('bg-background/50');
    } else {
        navbar.classList.remove('bg-background/90', 'shadow-lg');
        navbar.classList.add('bg-background/50');
    }
});

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        // Toggle classes for smooth animation
        mobileMenu.classList.toggle('max-h-0');
        mobileMenu.classList.toggle('opacity-0');
        mobileMenu.classList.toggle('-translate-y-5'); // Slide effect
        mobileMenu.classList.toggle('invisible');
        mobileMenu.classList.toggle('max-h-screen');
        mobileMenu.classList.toggle('opacity-100');
        mobileMenu.classList.toggle('translate-y-0');
    });

    // Close menu when a link is clicked
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            // Revert to hidden state
            mobileMenu.classList.add('max-h-0', 'opacity-0', '-translate-y-5', 'invisible');
            mobileMenu.classList.remove('max-h-screen', 'opacity-100', 'translate-y-0');
        });
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

import { firebaseConfig } from "./firebase-config.js";


// Initialize Firebase only if config is valid (to prevent errors before user setup)
let db;
if (firebaseConfig.apiKey) {
    const app = initializeApp(firebaseConfig);
    db = getFirestore(app);
} else {
    console.warn("Firebase config is missing. Contact form will not save to database.");
}

// Contact Form Handler
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (!db) {
            alert("Database not connected! Please update script.js with your Firebase Config.");
            return;
        }

        const name = document.getElementById('contact-name').value;
        const email = document.getElementById('contact-email').value;
        const message = document.getElementById('contact-message').value;
        const submitBtn = contactForm.querySelector('button[type="submit"]');

        try {
            // Disable button and show loading state
            submitBtn.disabled = true;
            submitBtn.textContent = "Sending...";

            // Save to Firestore
            await addDoc(collection(db, "messages"), {
                name: name,
                email: email,
                message: message,
                timestamp: new Date()
            });

            // Success feedback
            alert("Message sent successfully! I'll get back to you soon.");
            contactForm.reset();

        } catch (error) {
            console.error("Error adding document: ", error);
            alert("Oops! Something went wrong. Please try again.");
        } finally {
            // Restore button state
            submitBtn.disabled = false;
            submitBtn.textContent = "Send Message";
        }
    });
}
