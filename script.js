document.addEventListener('DOMContentLoaded', () => {
    const cursor = document.getElementById('custom-cursor');
    const progressBar = document.getElementById('progress-bar');
    const cards = document.querySelectorAll('.bike-card');

    // Custom Cursor Movement
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        cursor.style.transform = `translate(-50%, -50%)`;
    });

    // Cursor interaction
    document.querySelectorAll('a, button, .bike-card').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.width = '60px';
            cursor.style.height = '60px';
            cursor.style.borderColor = '#ff0000';
            cursor.style.backgroundColor = 'rgba(255, 0, 0, 0.1)';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.width = '20px';
            cursor.style.height = '20px';
            cursor.style.borderColor = '#00f2ff';
            cursor.style.backgroundColor = 'transparent';
        });
    });

    // Scroll Progress
    window.addEventListener('scroll', () => {
        const totalHeight = document.body.scrollHeight - window.innerHeight;
        const progress = (window.pageYOffset / totalHeight) * 100;
        progressBar.style.width = progress + '%';
    });

    // Intersection Observer for Reveal
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                // Add a "booting up" look
                entry.target.style.filter = 'brightness(2) contrast(1.5)';
                setTimeout(() => {
                    entry.target.style.filter = 'none';
                }, 100);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = 'all 0.6s cubic-bezier(0.23, 1, 0.32, 1)';
        observer.observe(card);
    });

    // Periodic "Glitch" effect
    setInterval(() => {
        const randomCard = cards[Math.floor(Math.random() * cards.length)];
        randomCard.style.transform = 'translateX(' + (Math.random() * 4 - 2) + 'px)';
        setTimeout(() => {
            randomCard.style.transform = 'translateX(0)';
        }, 50);
    }, 2000);
});
