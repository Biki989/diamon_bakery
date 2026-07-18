document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    
    // Check initial scroll position
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    }

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.add('scrolled'); // keep dark navbar always, or toggle it
            // actually let's toggle it based on scroll
            if(window.scrollY < 50) {
                navbar.classList.remove('scrolled');
            }
        }
    });

    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileBtn.querySelector('i');
        if(navLinks.classList.contains('active')) {
            icon.classList.replace('fa-bars', 'fa-xmark');
        } else {
            icon.classList.replace('fa-xmark', 'fa-bars');
        }
    });

    // Intersection Observer for Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in-up, .slide-in-left, .slide-in-right');
    animatedElements.forEach(el => observer.observe(el));

    // Toast Notification System
    const toast = document.getElementById('toast');
    let toastTimeout;

    function showToast(message) {
        toast.textContent = message;
        toast.classList.add('show');
        
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // Interactive Buttons
    const phoneBtn = document.getElementById('show-phone');
    if(phoneBtn) {
        phoneBtn.addEventListener('click', (e) => {
            e.preventDefault();
            // In a real app this might show actual phone, here we copy or show alert
            const phoneNum = "+91 98765 43210"; 
            phoneBtn.innerHTML = `<i class="fa-solid fa-phone"></i> ${phoneNum}`;
            showToast("Phone number revealed!");
            
            // Optionally redirect to tel link after a slight delay
            // setTimeout(() => window.location.href = `tel:${phoneNum.replace(/\s+/g, '')}`, 500);
        });
    }

    const orderBtn = document.getElementById('order-online-btn');
    const navOrderBtn = document.querySelector('.nav-btn');
    
    [orderBtn, navOrderBtn].forEach(btn => {
        if(btn) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                showToast("Opening online ordering portal...");
                // Add functionality to redirect to order page
            });
        }
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            if(this.getAttribute('href') !== '#') {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if(target) {
                    // close mobile menu if open
                    navLinks.classList.remove('active');
                    mobileBtn.querySelector('i').classList.replace('fa-xmark', 'fa-bars');

                    window.scrollTo({
                        top: target.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});
