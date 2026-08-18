/**
 * HAIR GLOSSY LUXURY UNISEX SALON
 * Production-ready Vanilla JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // --- 1. GLOBAL ELEMENTS ---
  const header = document.getElementById('main-header');
  const scrollProgress = document.getElementById('scroll-progress');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-nav-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const navLinks = document.querySelectorAll('.nav-link');
  const backToTopBtn = document.getElementById('back-to-top');

  // --- 2. SCROLL PROGRESS & HEADER GLASS EFFECT ---
  const handleScroll = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${scrollPercent}%`;
    }

    if (header) {
      if (scrollTop > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    if (backToTopBtn) {
      if (scrollTop > 400) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Back to top click
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --- 3. ACTIVE NAVIGATION SCROLL SPY ---
  const sections = document.querySelectorAll('section[id]');
  const observeSections = () => {
    const scrollPosition = window.scrollY + 180;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop;
      const sectionId = current.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
        mobileLinks.forEach(link => {
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  };
  window.addEventListener('scroll', observeSections, { passive: true });

  // --- 4. MOBILE NAVIGATION ---
  if (mobileToggle && mobileNav) {
    const toggleMobileMenu = () => {
      const isOpen = mobileNav.classList.contains('open');
      if (isOpen) {
        mobileNav.classList.remove('open');
        mobileToggle.classList.remove('active');
        document.body.style.overflow = '';
      } else {
        mobileNav.classList.add('open');
        mobileToggle.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    };

    mobileToggle.addEventListener('click', toggleMobileMenu);

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        mobileToggle.classList.remove('active');
        document.body.style.overflow = '';
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
        toggleMobileMenu();
      }
    });
  }

  // --- 5. FLOATING GOLD PARTICLES CANVAS (HERO) ---
  const canvas = document.getElementById('hero-particles');
  if (canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = (canvas.width = canvas.parentElement.offsetWidth);
    let height = (canvas.height = canvas.parentElement.offsetHeight);

    const particlesCount = Math.floor(Math.min(width, 1200) / 25);
    const particles = [];

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * width;
        this.y = height + Math.random() * 50;
        this.size = Math.random() * 2.2 + 0.6;
        this.speedY = Math.random() * 0.45 + 0.15;
        this.speedX = (Math.random() - 0.5) * 0.25;
        this.opacity = Math.random() * 0.5 + 0.2;
        this.color = Math.random() > 0.4 ? 'rgba(212, 175, 55,' : 'rgba(232, 201, 143,';
      }
      update() {
        this.y -= this.speedY;
        this.x += this.speedX;
        if (this.y < -10) {
          this.reset();
        }
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `${this.color} ${this.opacity})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = 'rgba(212, 175, 55, 0.5)';
        ctx.fill();
      }
    }

    for (let i = 0; i < particlesCount; i++) {
      const p = new Particle();
      p.y = Math.random() * height; // initial random distribution
      particles.push(p);
    }

    const animateParticles = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animateParticles);
    };

    animateParticles();

    window.addEventListener('resize', () => {
      if (canvas.parentElement) {
        width = canvas.width = canvas.parentElement.offsetWidth;
        height = canvas.height = canvas.parentElement.offsetHeight;
      }
    }, { passive: true });
  }

  // --- 6. SCROLL REVEAL (INTERSECTION OBSERVER) ---
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-zoom');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback for old browsers
    revealElements.forEach(el => el.classList.add('reveal-active'));
  }

  // --- 7. SIGNATURE SERVICES TABS ---
  const serviceTabBtns = document.querySelectorAll('.tab-btn[data-tab]');
  const serviceTabPanes = document.querySelectorAll('.services-tab-pane');

  serviceTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-tab');

      serviceTabBtns.forEach(b => b.classList.remove('active'));
      serviceTabPanes.forEach(pane => pane.classList.remove('active'));

      btn.classList.add('active');
      const targetPane = document.getElementById(targetId);
      if (targetPane) {
        targetPane.classList.add('active');
      }
    });
  });

  // --- 8. BEFORE / AFTER TRANSFORMATION SLIDER ---
  const baContainer = document.getElementById('transformation-slider');
  if (baContainer) {
    const afterWrap = baContainer.querySelector('.ba-image-after-wrap');
    const afterImg = baContainer.querySelector('.ba-image-after');
    const handle = baContainer.querySelector('.ba-handle');

    let isSliding = false;

    const setSliderPosition = (xPos) => {
      const rect = baContainer.getBoundingClientRect();
      let position = ((xPos - rect.left) / rect.width) * 100;
      if (position < 0) position = 0;
      if (position > 100) position = 100;

      afterWrap.style.width = `${position}%`;
      handle.style.left = `${position}%`;
      afterImg.style.width = `${rect.width}px`;
    };

    const updateDimensions = () => {
      const rect = baContainer.getBoundingClientRect();
      afterImg.style.width = `${rect.width}px`;
    };

    window.addEventListener('resize', updateDimensions, { passive: true });
    updateDimensions();

    const startSlide = (e) => {
      isSliding = true;
      const clientX = e.clientX || (e.touches && e.touches[0].clientX);
      setSliderPosition(clientX);
    };

    const stopSlide = () => {
      isSliding = false;
    };

    const moveSlide = (e) => {
      if (!isSliding) return;
      const clientX = e.clientX || (e.touches && e.touches[0].clientX);
      if (clientX !== undefined) {
        setSliderPosition(clientX);
      }
    };

    baContainer.addEventListener('mousedown', startSlide);
    window.addEventListener('mouseup', stopSlide);
    window.addEventListener('mousemove', moveSlide);

    baContainer.addEventListener('touchstart', startSlide, { passive: true });
    window.addEventListener('touchend', stopSlide);
    window.addEventListener('touchmove', moveSlide, { passive: true });
  }

  // --- 9. GALLERY FILTER & LIGHTBOX ---
  const galleryFilterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-image');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCat = document.getElementById('lightbox-category');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let currentGalleryIndex = 0;
  let activeGalleryItems = Array.from(galleryItems);

  // Filter gallery items
  galleryFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      galleryFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      activeGalleryItems = [];

      galleryItems.forEach(item => {
        const itemCat = item.getAttribute('data-category');
        if (filter === 'all' || itemCat === filter) {
          item.style.display = 'block';
          activeGalleryItems.push(item);
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // Lightbox functions
  const openLightbox = (index) => {
    if (!lightbox || activeGalleryItems.length === 0) return;
    currentGalleryIndex = index;
    const item = activeGalleryItems[currentGalleryIndex];
    const img = item.querySelector('.gallery-img');
    const title = item.getAttribute('data-title') || '';
    const cat = item.getAttribute('data-category-label') || '';

    lightboxImg.src = img.src;
    lightboxImg.alt = title;
    lightboxTitle.textContent = title;
    lightboxCat.textContent = cat;

    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  };

  const showPrevLightbox = () => {
    if (activeGalleryItems.length === 0) return;
    currentGalleryIndex = (currentGalleryIndex - 1 + activeGalleryItems.length) % activeGalleryItems.length;
    openLightbox(currentGalleryIndex);
  };

  const showNextLightbox = () => {
    if (activeGalleryItems.length === 0) return;
    currentGalleryIndex = (currentGalleryIndex + 1) % activeGalleryItems.length;
    openLightbox(currentGalleryIndex);
  };

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const index = activeGalleryItems.indexOf(item);
      if (index !== -1) {
        openLightbox(index);
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', (e) => { e.stopPropagation(); showPrevLightbox(); });
  if (lightboxNext) lightboxNext.addEventListener('click', (e) => { e.stopPropagation(); showNextLightbox(); });

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target.classList.contains('lightbox-content-box')) {
        closeLightbox();
      }
    });
  }

  // Keyboard navigation for lightbox
  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPrevLightbox();
    if (e.key === 'ArrowRight') showNextLightbox();
  });

  // Touch swipe support for lightbox
  if (lightbox) {
    let touchStartX = 0;
    let touchEndX = 0;
    lightbox.addEventListener('touchstart', e => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener('touchend', e => {
      touchEndX = e.changedTouches[0].screenX;
      if (touchEndX < touchStartX - 50) showNextLightbox();
      if (touchEndX > touchStartX + 50) showPrevLightbox();
    }, { passive: true });
  }

  // --- 10. TESTIMONIALS CAROUSEL ---
  const testimonialSlides = document.querySelectorAll('.testimonial-slide');
  const carouselDots = document.querySelectorAll('.carousel-dot');
  let currentSlide = 0;
  let testimonialInterval = null;

  const showTestimonial = (index) => {
    testimonialSlides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
    carouselDots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
    currentSlide = index;
  };

  const nextTestimonial = () => {
    const next = (currentSlide + 1) % testimonialSlides.length;
    showTestimonial(next);
  };

  const startAutoSlide = () => {
    if (testimonialSlides.length > 1) {
      testimonialInterval = setInterval(nextTestimonial, 5000);
    }
  };

  const stopAutoSlide = () => {
    if (testimonialInterval) {
      clearInterval(testimonialInterval);
      testimonialInterval = null;
    }
  };

  carouselDots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      stopAutoSlide();
      showTestimonial(idx);
      startAutoSlide();
    });
  });

  const carouselWrap = document.querySelector('.testimonial-carousel-wrap');
  if (carouselWrap) {
    carouselWrap.addEventListener('mouseenter', stopAutoSlide);
    carouselWrap.addEventListener('mouseleave', startAutoSlide);

    // Touch swipe for testimonial
    let testTouchStart = 0;
    let testTouchEnd = 0;
    carouselWrap.addEventListener('touchstart', e => {
      testTouchStart = e.changedTouches[0].screenX;
    }, { passive: true });

    carouselWrap.addEventListener('touchend', e => {
      testTouchEnd = e.changedTouches[0].screenX;
      if (testTouchEnd < testTouchStart - 40) {
        nextTestimonial();
      } else if (testTouchEnd > testTouchStart + 40) {
        const prev = (currentSlide - 1 + testimonialSlides.length) % testimonialSlides.length;
        showTestimonial(prev);
      }
    }, { passive: true });
  }

  startAutoSlide();

  // --- 11. IMAGE FALLBACK HANDLER ---
  const allImages = document.querySelectorAll('img');
  allImages.forEach(img => {
    img.addEventListener('error', () => {
      // Replace with elegant SVG luxury dark placeholder
      img.src = 'data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22600%22%20viewBox%3D%220%200%20600%20600%22%3E%3Crect%20fill%3D%22%23141414%22%20width%3D%22600%22%20height%3D%22600%22%2F%3E%3Cpath%20d%3D%22M200%2C300%20Q300%2C200%20400%2C300%20T200%2C300%22%20stroke%3D%22%23D4AF37%22%20stroke-width%3D%222%22%20fill%3D%22none%22%20opacity%3D%220.4%22%2F%3E%3Ctext%20fill%3D%22%23D4AF37%22%20font-family%3D%22serif%22%20font-size%3D%2220%22%20letter-spacing%3D%224%22%20x%3D%2250%25%22%20y%3D%2250%25%22%20text-anchor%3D%22middle%22%20dy%3D%22.3em%22%3EHAIR%20GLOSSY%3C%2Ftext%3E%3C%2Fsvg%3E';
    });
  });
});
