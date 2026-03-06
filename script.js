/* ========================================
   STEPX — Interactions & Animations
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ===== Preloader =====
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => preloader.classList.add('hidden'), 1800);
    });
    // Fallback: hide preloader after 3s max
    setTimeout(() => preloader.classList.add('hidden'), 3000);

    // ===== Cursor Glow =====
    const cursorGlow = document.getElementById('cursorGlow');
    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorGlow.classList.add('visible');
    });

    function animateCursor() {
        glowX += (mouseX - glowX) * 0.08;
        glowY += (mouseY - glowY) * 0.08;
        cursorGlow.style.left = glowX + 'px';
        cursorGlow.style.top = glowY + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // ===== Navbar Scroll =====
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        // Scrolled state
        navbar.classList.toggle('scrolled', window.scrollY > 50);

        // Active section detection
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });

    // ===== Mobile Nav Toggle =====
    const navToggle = document.getElementById('navToggle');
    const navLinksContainer = document.getElementById('navLinks');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinksContainer.classList.toggle('open');
    });

    navLinksContainer.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinksContainer.classList.remove('open');
        });
    });

    // ===== Hero Particles =====
    const particlesContainer = document.getElementById('heroParticles');
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.classList.add('hero-particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = 50 + Math.random() * 50 + '%';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = 4 + Math.random() * 4 + 's';
        const colors = ['#a855f7', '#6366f1', '#06b6d4', '#f43f5e', '#f59e0b'];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.width = 2 + Math.random() * 3 + 'px';
        particle.style.height = particle.style.width;
        particlesContainer.appendChild(particle);
    }

    // ===== Stat Counter Animation =====
    const statNumbers = document.querySelectorAll('.hero-stat-number');
    let statsCounted = false;

    function animateStats() {
        if (statsCounted) return;
        statsCounted = true;

        statNumbers.forEach(num => {
            const target = parseFloat(num.getAttribute('data-target'));
            const isDecimal = target % 1 !== 0;
            const duration = 2000;
            const startTime = performance.now();

            function updateCount(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                // Ease out cubic
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = target * eased;

                if (isDecimal) {
                    num.textContent = current.toFixed(1);
                } else {
                    num.textContent = Math.floor(current);
                }

                if (progress < 1) {
                    requestAnimationFrame(updateCount);
                }
            }
            requestAnimationFrame(updateCount);
        });
    }

    // Intersection observer for stats
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateStats();
                }
            });
        }, { threshold: 0.5 });
        statsObserver.observe(heroStats);
    }

    // ===== Scroll Reveal =====
    const revealElements = document.querySelectorAll(
        '.section-header, .product-card, .about-grid, .collection-item, .review-card, .newsletter-box, .about-feature'
    );

    revealElements.forEach(el => el.classList.add('reveal'));

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 80);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ===== Product Card Tilt Effect =====
    const tiltCards = document.querySelectorAll('[data-tilt]');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / centerY * -5;
            const rotateY = (x - centerX) / centerX * 5;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    // ===== Collection Category Filter =====
    const catButtons = document.querySelectorAll('.cat-btn');
    const collectionItems = document.querySelectorAll('.collection-item');

    catButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            catButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-category');

            collectionItems.forEach(item => {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    item.classList.remove('hidden');
                    item.style.animation = 'fadeInUp 0.5s ease-out forwards';
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });

    // ===== Reviews Slider =====
    const reviewCards = document.querySelectorAll('.review-card');
    const reviewNavBtns = document.querySelectorAll('.review-nav-btn');
    let currentReview = 0;
    let reviewInterval;

    function showReview(index) {
        reviewCards.forEach(c => c.classList.remove('active'));
        reviewNavBtns.forEach(b => b.classList.remove('active'));
        reviewCards[index].classList.add('active');
        reviewNavBtns[index].classList.add('active');
        currentReview = index;
    }

    reviewNavBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const index = parseInt(btn.getAttribute('data-index'));
            showReview(index);
            clearInterval(reviewInterval);
            startReviewAutoplay();
        });
    });

    function startReviewAutoplay() {
        reviewInterval = setInterval(() => {
            const next = (currentReview + 1) % reviewCards.length;
            showReview(next);
        }, 5000);
    }
    startReviewAutoplay();

    // ===== Cart System =====
    const cart = [];
    const cartOverlay = document.getElementById('cartOverlay');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartClose = document.getElementById('cartClose');
    const cartItemsContainer = document.getElementById('cartItems');
    const cartFooter = document.getElementById('cartFooter');
    const cartTotalEl = document.getElementById('cartTotal');
    const cartCountEl = document.getElementById('cartCount');
    const navCartBtn = document.getElementById('navCartBtn');
    const cartShopBtn = document.getElementById('cartShopBtn');

    function openCart() {
        cartOverlay.classList.add('open');
        cartDrawer.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeCart() {
        cartOverlay.classList.remove('open');
        cartDrawer.classList.remove('open');
        document.body.style.overflow = '';
    }

    navCartBtn.addEventListener('click', openCart);
    cartClose.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);
    cartShopBtn.addEventListener('click', () => {
        closeCart();
    });

    function updateCartUI() {
        const count = cart.length;

        // Update count badge
        cartCountEl.textContent = count;
        if (count > 0) {
            cartCountEl.classList.add('visible');
        } else {
            cartCountEl.classList.remove('visible');
        }

        // Update drawer
        if (count === 0) {
            cartItemsContainer.innerHTML = `
                <div class="cart-empty">
                    <span>🛒</span>
                    <p>Your cart is empty</p>
                    <a href="#drops" class="btn btn-primary btn-sm" onclick="document.getElementById('cartOverlay').classList.remove('open'); document.getElementById('cartDrawer').classList.remove('open'); document.body.style.overflow='';">SHOP NOW</a>
                </div>`;
            cartFooter.style.display = 'none';
        } else {
            let html = '';
            let total = 0;
            cart.forEach((item, index) => {
                total += item.price;
                html += `
                    <div class="cart-item">
                        <div class="cart-item-color">👟</div>
                        <div class="cart-item-details">
                            <div class="cart-item-name">${item.name}</div>
                            <div class="cart-item-price">$${item.price}</div>
                        </div>
                        <button class="cart-item-remove" data-index="${index}" aria-label="Remove">✕</button>
                    </div>`;
            });
            cartItemsContainer.innerHTML = html;
            cartTotalEl.textContent = '$' + total;
            cartFooter.style.display = 'block';

            // Bind remove buttons
            cartItemsContainer.querySelectorAll('.cart-item-remove').forEach(btn => {
                btn.addEventListener('click', () => {
                    const i = parseInt(btn.getAttribute('data-index'));
                    cart.splice(i, 1);
                    updateCartUI();
                });
            });
        }
    }

    // Add to cart buttons
    document.querySelectorAll('.product-btn:not(:disabled)').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const name = btn.getAttribute('data-product');
            const price = parseInt(btn.getAttribute('data-price'));

            cart.push({ name, price });
            updateCartUI();

            // Button feedback
            const originalHTML = btn.innerHTML;
            btn.classList.add('added');
            btn.innerHTML = '✓ ADDED';

            setTimeout(() => {
                btn.classList.remove('added');
                btn.innerHTML = originalHTML;
            }, 1500);

            // Quick flash open cart
            openCart();
        });
    });

    // ===== Newsletter Form =====
    const newsletterForm = document.getElementById('newsletterForm');
    const newsletterSuccess = document.getElementById('newsletterSuccess');

    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        newsletterForm.style.display = 'none';
        newsletterSuccess.classList.add('visible');
    });

    // ===== Smooth Scroll for all anchor links =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const href = anchor.getAttribute('href');
            if (href === '#') return;
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ===== Keyboard accessibility: Escape to close cart =====
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeCart();
            navToggle.classList.remove('active');
            navLinksContainer.classList.remove('open');
        }
    });

});
