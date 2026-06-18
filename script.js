document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. NAVBAR SCROLL EFFECT
       ========================================================================== */
    const header = document.getElementById('main-header');
    
    const checkScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Initial check on load

    /* ==========================================================================
       2. MOBILE HAMBURGER MENU
       ========================================================================== */
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navbar = document.getElementById('navbar');
    const navLinksList = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        hamburgerBtn.classList.toggle('active');
        navbar.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    };

    const closeMenu = () => {
        hamburgerBtn.classList.remove('active');
        navbar.classList.remove('active');
        document.body.classList.remove('no-scroll');
    };

    hamburgerBtn.addEventListener('click', toggleMenu);

    navLinksList.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    /* ==========================================================================
       3. INTERSECTION OBSERVER FOR ACTIVE NAV HIGHLIGHT
       ========================================================================== */
    const sections = document.querySelectorAll('section');
    
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px', // Trigger when section occupies mid-screen
        threshold: 0
    };

    const observerCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                // Remove active class from all links
                navLinksList.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach(section => observer.observe(section));

    /* ==========================================================================
       4. GALLERY FILTER LOGIC
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons and add to clicked
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                // Add fade-out visual cue before hiding
                item.style.opacity = '0';
                item.style.transform = 'scale(0.95)';

                setTimeout(() => {
                    if (filterValue === 'all' || itemCategory === filterValue) {
                        item.classList.remove('hide');
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        item.classList.add('hide');
                    }
                }, 300);
            });
        });
    });

    /* ==========================================================================
       5. INTERACTIVE CONTACT FORM SUBMISSION
       ========================================================================== */
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('form-success');
    const submitBtn = document.getElementById('form-submit-btn');
    const resetFormBtn = document.getElementById('btn-reset-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Disable submit button and change text to loading state
            submitBtn.disabled = true;
            submitBtn.textContent = 'Memproses Permintaan Anda...';

            // Extract form inputs to simulate logging
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                vehicleType: document.getElementById('vehicle_type').value,
                message: document.getElementById('message').value
            };

            console.log('PT Panca Tunggal Bersatu - Form Submission Received:', formData);

            // Simulate server network latency (1.5 seconds)
            setTimeout(() => {
                // Show success container with scale/fade animation
                formSuccess.classList.add('active');
                
                // Reset form fields
                contactForm.reset();
                
                // Reset submit button text
                submitBtn.disabled = false;
                submitBtn.textContent = 'Kirim Permintaan Penawaran';
            }, 1500);
        });
    }

    if (resetFormBtn) {
        resetFormBtn.addEventListener('click', () => {
            formSuccess.classList.remove('active');
        });
    }

    /* ==========================================================================
       6. LIGHTBOX MODAL FOR PORTFOLIO DETAILS
       ========================================================================== */
    const lightbox = document.getElementById('lightbox');
    const lightboxImgContainer = document.getElementById('lightbox-img-container');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const title = item.querySelector('h4').textContent;
            const client = item.querySelector('p').textContent;
            const placeholder = item.querySelector('.gallery-img-placeholder');
            
            // Replicate the placeholder background style for the lightbox container
            const bgStyle = window.getComputedStyle(placeholder).backgroundImage;
            const bgColor = window.getComputedStyle(placeholder).backgroundColor;
            
            // Set image view
            lightboxImgContainer.innerHTML = '';
            const previewBox = document.createElement('div');
            previewBox.className = 'lightbox-img-placeholder';
            previewBox.style.width = '100%';
            previewBox.style.height = '100%';
            previewBox.style.backgroundImage = bgStyle;
            previewBox.style.backgroundColor = bgColor;
            previewBox.style.backgroundSize = 'cover';
            previewBox.style.backgroundPosition = 'center';
            previewBox.style.position = 'relative';
            
            // Replicate text label
            const textLabel = document.createElement('div');
            textLabel.textContent = `FOTO TEKNIS: ${title.toUpperCase()}`;
            textLabel.style.position = 'absolute';
            textLabel.style.top = '50%';
            textLabel.style.left = '50%';
            textLabel.style.transform = 'translate(-50%, -50%)';
            textLabel.style.fontSize = '1.8rem';
            textLabel.style.fontWeight = '800';
            textLabel.style.color = '#fff';
            textLabel.style.opacity = '0.15';
            textLabel.style.letterSpacing = '2px';
            textLabel.style.textAlign = 'center';
            textLabel.style.width = '90%';
            
            previewBox.appendChild(textLabel);
            lightboxImgContainer.appendChild(previewBox);

            // Set Title & Client Subtitle
            lightboxCaption.innerHTML = `
                <h4>${title}</h4>
                <p>${client}</p>
            `;

            // Open Modal
            lightbox.classList.add('active');
            document.body.classList.add('no-scroll');
        });
    });

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        if (!navbar.classList.contains('active')) {
            document.body.classList.remove('no-scroll');
        }
    };

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target === lightbox.querySelector('.lightbox-content-wrapper')) {
                closeLightbox();
            }
        });
    }

    // Keyboard ESC key to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeLightbox();
            closeMenu();
        }
    });
});
