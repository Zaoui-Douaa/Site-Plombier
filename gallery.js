document.addEventListener('DOMContentLoaded', function() {
    // Défilement fluide vers la section des onglets au chargement
    const contentTabs = document.querySelector('.content-tabs');
    if (contentTabs) {
        setTimeout(() => {
            contentTabs.scrollIntoView({ behavior: 'smooth' });
        }, 100); // Petit délai pour s'assurer que tout est chargé
    }

    // Lightbox
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    document.body.appendChild(lightbox);

    const lightboxImg = document.createElement('img');
    lightboxImg.className = 'lightbox-img';
    lightbox.appendChild(lightboxImg);

    const closeLightbox = document.createElement('span');
    closeLightbox.className = 'close-lightbox';
    closeLightbox.innerHTML = '&times;';
    lightbox.appendChild(closeLightbox);

    const lightboxCaption = document.createElement('div');
    lightboxCaption.className = 'lightbox-caption';
    lightbox.appendChild(lightboxCaption);

    // Gestion du clic sur les images de la galerie
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            lightboxImg.src = img.src;
            lightboxCaption.textContent = img.alt;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    // Fermeture de la lightbox
    closeLightbox.addEventListener('click', () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // Navigation clavier
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // Menu mobile
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuBtn.classList.toggle('active');
        });

        // Fermer le menu quand on clique sur un lien
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuBtn.classList.remove('active');
            });
        });
    }
});

// Gestion des onglets
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

if (tabBtns.length > 0) {
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Retirer la classe active de tous les boutons et contenus
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Ajouter la classe active au bouton cliqué
            btn.classList.add('active');
            
            // Afficher le contenu correspondant
            const tabId = btn.getAttribute('data-tab');
            const tabContent = document.getElementById(tabId);
            if (tabContent) {
                tabContent.classList.add('active');
                
                // Effet de défilement fluide vers le haut
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                
                // Si c'est l'onglet vidéo, on déclenche le chargement des vidéos
                if (tabId === 'videos') {
                    // Ici vous pouvez ajouter du code pour le chargement paresseux des vidéos si nécessaire
                    console.log('Chargement des vidéos...');
                }
            }
        });
    });
}

// Chargement paresseux des images
const lazyLoadImages = () => {
    const images = document.querySelectorAll('img[loading="lazy"]');
    console.log(`Nombre d'images trouvées: ${images.length}`);
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    const dataSrc = img.getAttribute('data-src');
                    console.log(`Chargement de l'image: ${dataSrc}`);
                    if (dataSrc) {
                        img.onload = () => {
                            console.log(`Image chargée: ${dataSrc}`);
                            img.removeAttribute('data-src');
                        };
                        img.onerror = () => {
                            console.error(`Erreur de chargement: ${dataSrc}`);
                        };
                        img.src = dataSrc;
                        imageObserver.unobserve(img);
                    }
                }
            });
        }, {
            rootMargin: '200px', // Charge les images 200px avant qu'elles n'entrent dans le viewport
            threshold: 0.01
        });

        images.forEach(img => {
            if (img.hasAttribute('data-src')) {
                console.log(`Observation de l'image: ${img.getAttribute('data-src')}`);
                imageObserver.observe(img);
            }
        });
    } else {
        // Fallback pour les navigateurs qui ne supportent pas IntersectionObserver
        images.forEach(img => {
            if (img.hasAttribute('data-src')) {
                img.src = img.getAttribute('data-src');
                img.removeAttribute('data-src');
            }
        });
    }
};

// Démarrer le chargement paresseux des images
document.addEventListener('DOMContentLoaded', lazyLoadImages);
