document.addEventListener('DOMContentLoaded', () => {
    // Accordion Logic
    const accordionToggle = document.getElementById('origin-story-toggle');
    const accordionContent = accordionToggle.nextElementSibling;

    accordionToggle.addEventListener('click', () => {
        const isActive = accordionToggle.classList.contains('active');

        // Toggle Active Class
        accordionToggle.classList.toggle('active');

        if (!isActive) {
            accordionContent.style.maxHeight = accordionContent.scrollHeight + "px";
        } else {
            accordionContent.style.maxHeight = 0;
        }
    });

    // Subtle Fade-in Animation for Cards using Intersection Observer
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.classList.add('fade-in');
        observer.observe(card);
    });

    // Modal Logic
    const modal = document.getElementById('deck-modal');
    const closeModal = document.querySelector('.close-modal');

    window.openDeck = () => {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    closeModal.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // Smooth Scroll for all links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
