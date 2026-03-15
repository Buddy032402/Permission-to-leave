document.addEventListener('DOMContentLoaded', () => {
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    });

    AOS.init({ duration: 1000, once: true });
    gsap.registerPlugin(ScrollTrigger);

    // Smooth scrolling
    const lenis = new Lenis();
    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Parallax effect
    gsap.utils.toArray('.story-section .background-image').forEach(bg => {
        gsap.to(bg, {
            backgroundPosition: `50% ${-window.innerHeight / 2}px`,
            ease: 'none',
            scrollTrigger: { trigger: bg.parentElement, scrub: true }
        });
    });

    // Navigation active link
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.side-nav a');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 60) current = section.getAttribute('id');
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) link.classList.add('active');
        });
    });

    // ===== Background Music =====
    const backgroundMusic = document.getElementById('background-music');
    const musicToggleBtn = document.getElementById('music-toggle');

    window.addEventListener('load', () => {
        backgroundMusic.volume = 0;
        backgroundMusic.play().then(() => {
            // Fade in volume
            gsap.to(backgroundMusic, { volume: 0.3, duration: 2 });
            backgroundMusic.muted = false; // unmute after fade-in
            musicToggleBtn.classList.add('playing');
        }).catch(err => console.log('Autoplay blocked:', err));
    });

    // Music Toggle Button
    musicToggleBtn.addEventListener('click', () => {
        if (backgroundMusic.paused) {
            backgroundMusic.play().then(() => musicToggleBtn.classList.add('playing'))
            .catch(err => console.log('Playback blocked:', err));
        } else {
            backgroundMusic.pause();
            musicToggleBtn.classList.remove('playing');
        }
    });

    // Hamburger Menu
    const hamburger = document.querySelector('.hamburger-menu');
    const sideNav = document.querySelector('.side-nav');
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        sideNav.classList.toggle('open');
    });
});