window.addEventListener('scroll', function() {
    const header = document.querySelector('header'); 
    if (header) { 
        if (window.scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
});

function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        
        const mobileNav = document.getElementById('mobile-nav'); 
        if (mobileNav && mobileNav.classList.contains('active')) {
            mobileNav.classList.remove('active');
            
            const menuIcon = document.getElementById('menu-icon');
            if (menuIcon) {
                 menuIcon.textContent = '☰';
            }
        }
    }
}

function toggleMobileMenu() {
    const mobileNav = document.getElementById('mobile-nav');
    const menuIcon = document.getElementById('menu-icon');
    
    if (mobileNav && menuIcon) {
        mobileNav.classList.toggle('active');
        menuIcon.textContent = mobileNav.classList.contains('active') ? '✕' : '☰';
    }
}

function animateProgressBars() {
    const progressFills = document.querySelectorAll('.progress-fill');
    
    if (progressFills.length > 0) {
        progressFills.forEach((fill, index) => {
            setTimeout(() => {
                fill.classList.add('animated');
            }, index * 100);
        });
    }
}


const observerOptions = {
    threshold: 0.05, 
    rootMargin: '0px 0px -50px 0px' 
};

const observer = new IntersectionObserver(function(entries, obs) {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('visible')) {
            
            entry.target.classList.add('visible');
            
            if (entry.target.id === 'information' || entry.target.classList.contains('skill-application')) {
                 animateProgressBars();
            }

            obs.unobserve(entry.target); 
        }
    });
}, observerOptions);


document.addEventListener('DOMContentLoaded', function() {
    
    document.querySelectorAll('section:not(#home)').forEach(section => {
        observer.observe(section);
    });

    document.querySelectorAll('.project-card').forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`; 
        observer.observe(card);
    });
    
    document.querySelectorAll('.skill-application').forEach(skillContainer => {
        observer.observe(skillContainer);
    });

    const header = document.querySelector('header');
    if (header && window.scrollY > 20) {
        header.classList.add('scrolled');
    }
});