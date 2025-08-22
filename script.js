document.addEventListener('DOMContentLoaded', () => {
    // Header scroll effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Slider functionality with overlay animation
    const slides = document.querySelectorAll('.slide');
    const overlays = document.querySelectorAll('.slider-overlay');
    const dots = document.querySelectorAll('.slider-dot');
    let currentSlide = 0;

    const showSlide = (index) => {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
        overlays.forEach((overlay, i) => {
            overlay.classList.toggle('active', i === index);
        });
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    };

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });

    // Auto-slide every 7 seconds
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }, 7000);

    // Scroll-triggered animations
    const animateOnScroll = (elements, className) => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry, index) => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            entry.target.classList.add(className);
                        }, index * 250); // Staggered animation
                    }
                });
            },
            { threshold: 0.3 }
        );

        elements.forEach((el) => observer.observe(el));
    };

    // Stats animation (for index.html)
    const statsSection = document.querySelector('.stats');
    if (statsSection) {
        const stats = document.querySelectorAll('.stat');
        animateOnScroll(stats, 'visible');

        const statsObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                animateCounter(document.getElementById('branches-count'), 0, 5, 3000);
                animateCounter(document.getElementById('years-count'), 0, 20, 3000);
                animateCounter(document.getElementById('doctors-count'), 0, 12, 3000);
                animateCounter(document.getElementById('patients-count'), 0, 15000, 3000);
                statsObserver.disconnect();
            }
        }, { threshold: 0.5 });

        statsObserver.observe(statsSection);
    }

    const animateCounter = (element, start, end, duration) => {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            element.textContent = Math.floor(progress * (end - start) + start).toLocaleString();
            if (progress < 1) {
                requestAnimationFrame(step);
            }
        };
        requestAnimationFrame(step);
    };

    // Animate sections across all pages
    animateOnScroll([
        document.querySelector('.what-homeopathy'),
        document.querySelector('.intro-flex'),
        document.querySelector('.testimonials'),
        document.querySelector('.faq-section'),
        document.querySelector('.clinic-details'),
        document.querySelector('.newsletter'),
        document.querySelector('.about-mission'),
        document.querySelector('.about-team'),
        document.querySelector('.services-list'),
        document.querySelector('.service-benefits'),
        document.querySelector('.gallery'),
        document.querySelector('.contact-form'),
        document.querySelector('.contact-details')
    ].filter(Boolean), 'visible');

    animateOnScroll(document.querySelectorAll('.faq-item'), 'visible');
    animateOnScroll(document.querySelectorAll('.testimonial-item'), 'visible');
    animateOnScroll(document.querySelectorAll('.team-item'), 'visible');
    animateOnScroll(document.querySelectorAll('.service-item'), 'visible');
    animateOnScroll(document.querySelectorAll('.gallery-item'), 'visible');

    // FAQ toggle functionality
    const faqQuestions = document.querySelectorAll('.faq-q');
    faqQuestions.forEach((question) => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            const isVisible = answer.style.display === 'block';
            answer.style.display = isVisible ? 'none' : 'block';
            question.querySelector('i').classList.toggle('fa-plus-circle', isVisible);
            question.querySelector('i').classList.toggle('fa-minus-circle', !isVisible);
        });

        question.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                question.click();
            }
        });
    });

    // Newsletter subscription alert
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    newsletterForms.forEach((form) => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = form.querySelector('input[type="email"]');
            if (emailInput.value) {
                alert('Thank you for subscribing to Dr. Harmony’s newsletter! You’ll receive wellness tips soon.');
                emailInput.value = '';
            } else {
                alert('Please enter a valid email address.');
            }
        });
    });

    // Contact form submission alert
    const contactForm = document.querySelector('.contact-form-container');
    if (contactForm) {
        const formInputs = contactForm.querySelector('.form-inputs');
        formInputs.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameInput = formInputs.querySelector('input[type="text"]');
            const emailInput = formInputs.querySelector('input[type="email"]');
            const messageInput = formInputs.querySelector('textarea');
            if (nameInput.value && emailInput.value && messageInput.value) {
                alert('Thank you for your message! Our team will get back to you soon.');
                nameInput.value = '';
                emailInput.value = '';
                formInputs.querySelector('input[type="tel"]').value = '';
                formInputs.querySelector('select').value = '';
                messageInput.value = '';
            } else {
                alert('Please fill out all required fields.');
            }
        });
    }
});