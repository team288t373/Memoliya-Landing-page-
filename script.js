document.addEventListener('DOMContentLoaded', () => {

    /* --- FADE UP ANIMATION (Intersection Observer) --- */
    const fadeElements = document.querySelectorAll('.fade-up');

    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { root: null, rootMargin: '0px', threshold: 0.15 });

    fadeElements.forEach(el => fadeObserver.observe(el));

    /* --- STICKY BAR & FLOATING BUTTONS LOGIC --- */
    // Note: Sticky buttons are now permanently visible via CSS.

    /* --- MOBILE MENU --- */
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileNav = document.getElementById('mobile-nav');
    const mobileOverlay = document.getElementById('mobile-nav-overlay');

    function toggleMobileMenu() {
        mobileNav.classList.toggle('active');
        mobileOverlay.classList.toggle('active');
        document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
    }

    if (menuBtn) menuBtn.addEventListener('click', toggleMobileMenu);
    if (mobileOverlay) mobileOverlay.addEventListener('click', toggleMobileMenu);

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (mobileNav.classList.contains('active')) toggleMobileMenu();
        });
    });

    /* --- FAQ ACCORDION LOGIC --- */
    document.querySelectorAll('.faq-item').forEach(item => {
        item.querySelector('.faq-question').addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
            if (!isActive) item.classList.add('active');
        });
    });

    /* --- YOUTUBE VIDEO EMBED LOGIC --- */
    // Extract YouTube video ID from various URL formats
    function getYouTubeId(url) {
        if (!url) return null;
        url = url.trim();
        let match = url.match(/[?&]v=([^&]+)/);
        if (match) return match[1];
        match = url.match(/youtu\.be\/([^?&]+)/);
        if (match) return match[1];
        match = url.match(/\/embed\/([^?&]+)/);
        if (match) return match[1];
        match = url.match(/\/shorts\/([^?&]+)/);
        if (match) return match[1];
        // If it's already just an ID (11 chars)
        if (/^[a-zA-Z0-9_-]{11}$/.test(url)) return url;
        return null;
    }

    // Auto-load videos that have data-video-id set
    document.querySelectorAll('.video-placeholder[data-video-id]').forEach(placeholder => {
        const videoId = placeholder.getAttribute('data-video-id');
        if (videoId && videoId.trim() !== '') {
            loadYouTubeVideo(placeholder, videoId.trim());
        }
    });

    // Click on placeholder to add YouTube video via prompt
    document.querySelectorAll('.video-placeholder').forEach(placeholder => {
        placeholder.addEventListener('click', () => {
            // Skip if video already loaded
            if (placeholder.classList.contains('has-video')) return;

            const url = prompt('Paste YouTube video URL or ID:');
            if (!url) return;

            const videoId = getYouTubeId(url);
            if (!videoId) {
                alert('Invalid YouTube URL. Please try again.');
                return;
            }

            loadYouTubeVideo(placeholder, videoId);
        });
    });

    function loadYouTubeVideo(placeholder, videoId) {
        const iframe = document.createElement('iframe');
        iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?origin=${encodeURIComponent(window.location.origin)}`;
        iframe.setAttribute('allowfullscreen', '');
        iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
        iframe.setAttribute('loading', 'lazy');

        placeholder.classList.add('has-video');
        placeholder.innerHTML = '';
        placeholder.appendChild(iframe);
        placeholder.setAttribute('data-video-id', videoId);
    }

    /* --- HEADER SCROLL EFFECT --- */
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.9)';
        }
    }, { passive: true });

});
