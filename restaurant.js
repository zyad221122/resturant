// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.querySelector('.nav-menu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            navMenu.classList.remove('active');
        }
    });
});

// Reserve Table button
document.getElementById('reserveTable').addEventListener('click', () => {
    document.getElementById('reservations').scrollIntoView({ behavior: 'smooth' });
});

// Menu items data
const menuItems = {
    all: [
        { name: 'Caesar Salad', description: 'Fresh romaine lettuce, parmesan cheese, croutons, and our signature Caesar dressing', price: '$12', category: 'appetizers', emoji: '🥗' },
        { name: 'Bruschetta', description: 'Toasted bread topped with fresh tomatoes, basil, and mozzarella', price: '$10', category: 'appetizers', emoji: '🍞' },
        { name: 'Grilled Salmon', description: 'Atlantic salmon with lemon butter sauce, served with seasonal vegetables', price: '$28', category: 'mains', emoji: '🐟' },
        { name: 'Ribeye Steak', description: 'Prime cut ribeye, cooked to perfection, with garlic mashed potatoes', price: '$42', category: 'mains', emoji: '🥩' },
        { name: 'Pasta Carbonara', description: 'Creamy pasta with pancetta, parmesan, and black pepper', price: '$22', category: 'mains', emoji: '🍝' },
        { name: 'Tiramisu', description: 'Classic Italian dessert with coffee-soaked ladyfingers and mascarpone', price: '$10', category: 'desserts', emoji: '🍰' },
        { name: 'Chocolate Lava Cake', description: 'Warm chocolate cake with a molten center, served with vanilla ice cream', price: '$12', category: 'desserts', emoji: '🍫' },
        { name: 'Wine Selection', description: 'Curated selection of fine wines from around the world', price: '$15+', category: 'drinks', emoji: '🍷' },
        { name: 'Craft Cocktails', description: 'Handcrafted cocktails made with premium spirits and fresh ingredients', price: '$14', category: 'drinks', emoji: '🍸' }
    ],
    appetizers: [],
    mains: [],
    desserts: [],
    drinks: []
};

// Filter menu items by category
Object.keys(menuItems).forEach(category => {
    if (category !== 'all') {
        menuItems[category] = menuItems.all.filter(item => item.category === category);
    }
});

// Render menu items
function renderMenu(category = 'all') {
    const menuGrid = document.getElementById('menuGrid');
    const items = category === 'all' ? menuItems.all : menuItems[category];
    
    menuGrid.innerHTML = items.map(item => `
        <div class="menu-item">
            <div class="menu-item-image">${item.emoji}</div>
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <div class="menu-item-footer">
                <span class="menu-item-price">${item.price}</span>
                <button class="btn btn-primary" style="padding: 8px 20px; font-size: 0.9rem;">Order</button>
            </div>
        </div>
    `).join('');
}

// Menu tabs
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const category = btn.getAttribute('data-category');
        renderMenu(category);
    });
});

// Initial render
renderMenu();

// Reservation form
document.getElementById('reservationForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your reservation! We will confirm shortly via email.');
    e.target.reset();
});

// Contact form
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    e.target.reset();
});

// Testimonials slider
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial-card');

function showTestimonial(index) {
    testimonials.forEach((testimonial, i) => {
        testimonial.classList.toggle('active', i === index);
    });
}

document.getElementById('nextBtn').addEventListener('click', () => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
});

document.getElementById('prevBtn').addEventListener('click', () => {
    currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
    showTestimonial(currentTestimonial);
});

// Auto-rotate testimonials
setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
}, 5000);

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.menu-item, .feature').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
});


