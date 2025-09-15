// Menu mobile
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuBtn.classList.toggle('active');
});

// Fermer le menu quand on clique sur un lien
const navItems = document.querySelectorAll('.nav-links a');
navItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuBtn.classList.remove('active');
    });
});

// Animation au défilement
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 0);
});

// Animation des éléments au défilement
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.service-card, .feature, .about-content, .contact-container');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

// Ajouter des styles initiaux pour l'animation
const addInitialStyles = () => {
    const elements = document.querySelectorAll('.service-card, .feature, .about-content, .contact-container');
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
};

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    addInitialStyles();
    animateOnScroll();
    
    // Ajouter un délai pour l'animation au chargement
    setTimeout(animateOnScroll, 300);
});

// Animer les éléments au défilement
window.addEventListener('scroll', animateOnScroll);

// Lien WhatsApp cliquable
const whatsappBtn = document.createElement('a');
whatsappBtn.href = 'https://wa.me/0781450299'; // Remplacez par votre numéro
whatsappBtn.className = 'whatsapp-btn';
whatsappBtn.target = '_blank';
whatsappBtn.innerHTML = '<i class="fab fa-whatsapp"></i>';

document.body.appendChild(whatsappBtn);

// Ajouter le style pour le bouton WhatsApp
const whatsappStyle = document.createElement('style');
whatsappStyle.textContent = `
    .whatsapp-btn {
        position: fixed;
        bottom: 30px;
        right: 30px;
        background-color: #25D366;
        color: white;
        width: 60px;
        height: 60px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 30px;
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
        z-index: 100;
        transition: all 0.3s ease;
    }
    
    .whatsapp-btn:hover {
        transform: scale(1.1);
        box-shadow: 0 6px 15px rgba(0, 0, 0, 0.3);
    }
`;
document.head.appendChild(whatsappStyle);
