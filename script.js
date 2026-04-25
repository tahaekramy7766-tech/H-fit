// Storage keys
const STORAGE_KEYS = {
    products: 'hfit_products',
    whatsapp: 'hfit_whatsapp',
    email: 'hfit_email',
    brandName: 'hfit_brand_name'
};

// Default settings
const DEFAULT_SETTINGS = {
    whatsapp: '+201121676602',
    email: 'hello@hfit.com'
};

// Load products on page load
document.addEventListener('DOMContentLoaded', () => {
    loadProductsFromStorage();
    loadSettings();
    setupProductsUpdateListener();
});

// Load products from localStorage
function loadProductsFromStorage() {
    const productsData = localStorage.getItem(STORAGE_KEYS.products);
    const products = productsData ? JSON.parse(productsData) : null;

    if (products && products.length > 0) {
        renderProducts(products);
    }
}

// Render products
function renderProducts(products) {
    const productsGrid = document.getElementById('productsGrid');
    const whatsappNumber = localStorage.getItem(STORAGE_KEYS.whatsapp) || DEFAULT_SETTINGS.whatsapp;

    productsGrid.innerHTML = products.map((product, index) => `
        <div class="product-card">
            <div class="product-image" ${product.image ? `style="background-image: url('${product.image}'); background-size: cover; background-position: center; font-size: 0;"` : `style="font-size: 4rem;"`}>
                ${product.image ? '' : `<span>${product.emoji || '📦'}</span>`}
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <a href="https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}?text=I%20would%20like%20to%20order%20the%20${encodeURIComponent(product.name)}" 
                   class="whatsapp-btn" target="_blank">
                    📱 Order via WhatsApp
                </a>
            </div>
        </div>
    `).join('');
}

// Load settings
function loadSettings() {
    const email = localStorage.getItem(STORAGE_KEYS.email) || DEFAULT_SETTINGS.email;
    
    // Update contact email
    const emailLink = document.querySelector('a[href^="mailto:"]');
    if (emailLink) {
        emailLink.href = `mailto:${email}`;
        emailLink.textContent = email;
    }

    // Update WhatsApp links in contact section
    const contactWhatsappLink = document.querySelector('.contact-info a[href^="https://wa.me"]');
    if (contactWhatsappLink) {
        const whatsappNumber = localStorage.getItem(STORAGE_KEYS.whatsapp) || DEFAULT_SETTINGS.whatsapp;
        const cleanNumber = whatsappNumber.replace(/[^0-9]/g, '');
        contactWhatsappLink.href = `https://wa.me/${cleanNumber}`;
        contactWhatsappLink.textContent = whatsappNumber;
    }
}

// Setup listener for products update from admin panel
function setupProductsUpdateListener() {
    window.addEventListener('hfit-products-updated', (e) => {
        loadProductsFromStorage();
    });
}

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth scroll behavior for nav links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Contact Form Submission
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const message = contactForm.querySelector('textarea').value;
        
        // Get email from settings
        const recipientEmail = localStorage.getItem(STORAGE_KEYS.email) || DEFAULT_SETTINGS.email;
        
        // Create mailto link with form data
        const mailtoLink = `mailto:${recipientEmail}?subject=Contact from ${encodeURIComponent(name)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
        
        // Show success message
        alert('شكراً لتواصلك معنا! سنرد عليك قريباً.');
        contactForm.reset();
    });
}

// Add animation to product cards on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe product cards
function observeProductCards() {
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Call observe on initial load and when products update
document.addEventListener('DOMContentLoaded', observeProductCards);
window.addEventListener('hfit-products-updated', () => {
    setTimeout(observeProductCards, 100);
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    }
});
