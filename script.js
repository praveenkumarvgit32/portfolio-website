// Smooth scroll and highlight
document.querySelectorAll('.sidebar nav ul li a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelectorAll('.sidebar nav ul li a').forEach(a => a.classList.remove('active'));
        this.classList.add('active');
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Fade-in cards on scroll
window.addEventListener('scroll', () => {
    document.querySelectorAll('.fade-in').forEach(el => {
        const rect = el.getBoundingClientRect();
        if(rect.top < window.innerHeight-60) {
            el.style.opacity = 1;
            el.style.transform = 'none';
        }
    });
});

// Dark mode toggle
document.getElementById('toggle-mode').addEventListener('click', function() {
    document.body.classList.toggle('dark');
});
