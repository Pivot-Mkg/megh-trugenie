const body = document.body;
const nav = document.querySelector('.site-nav');
const navToggle = document.querySelector('.nav__toggle');
const navLinks = document.querySelectorAll('[data-scroll-target]');
const scrollTopButton = document.querySelector('[data-scroll-top]');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const updateNavState = () => {
  if (!nav) {
    return;
  }

  const shouldBeSolid = window.scrollY > 20 || nav.classList.contains('nav--open');
  nav.classList.toggle('nav--solid', shouldBeSolid);
};

const closeMenu = () => {
  if (!nav) {
    return;
  }

  nav.classList.remove('nav--open');
  body.classList.remove('body--locked');
  if (navToggle) {
    navToggle.setAttribute('aria-expanded', 'false');
  }
  updateNavState();
};

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('nav--open');
    body.classList.toggle('body--locked', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    updateNavState();
  });
}

window.addEventListener('scroll', updateNavState);
window.addEventListener('load', updateNavState);

if (scrollTopButton) {
  scrollTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    closeMenu();
  });
}

navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const href = link.getAttribute('href');
    const target = link.getAttribute('data-scroll-target');

    if (href === '#') {
      event.preventDefault();
    }

    if (target) {
      const targetElement = document.querySelector(target);
      if (targetElement) {
        event.preventDefault();
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    }

    closeMenu();
  });
});

const revealItems = document.querySelectorAll('[data-reveal]');

if (prefersReducedMotion) {
  revealItems.forEach((item) => item.classList.add('is-visible'));
} else if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries, observerInstance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observerInstance.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -80px 0px' }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const slider = document.querySelector('.product-slider');

if (slider) {
  const slides = Array.from(slider.querySelectorAll('.product-slide'));
  const dots = Array.from(slider.querySelectorAll('.product-dot'));
  let currentIndex = slides.findIndex((slide) => slide.classList.contains('is-active'));

  if (currentIndex < 0) {
    currentIndex = 0;
  }

  let autoTimer = null;
  let restartTimer = null;
  let isTransitioning = false;
  let touchStartX = 0;
  let touchEndX = 0;

  const setSlide = (index, direction = 'next') => {
    if (isTransitioning || index === currentIndex) return;
    
    isTransitioning = true;
    const prevIndex = currentIndex;
    currentIndex = index;

    slides.forEach((slide, slideIndex) => {
      slide.classList.remove('slide-prev', 'slide-next', 'is-active');
      
      if (slideIndex === index) {
        slide.classList.add('is-active');
      } else if (slideIndex === prevIndex) {
        slide.classList.add(direction === 'prev' ? 'slide-next' : 'slide-prev');
      }
      
      slide.setAttribute('aria-hidden', String(slideIndex !== index));
    });

    dots.forEach((dot, dotIndex) => {
      const dotSlideIndex = Number(dot.dataset.slide);
      const isActive = dotSlideIndex === index;
      
      setTimeout(() => {
        dot.classList.toggle('is-active', isActive);
        dot.setAttribute('aria-current', isActive ? 'true' : 'false');
      }, dotIndex * 50);
    });

    setTimeout(() => {
      isTransitioning = false;
      slides.forEach(slide => {
        slide.classList.remove('slide-prev', 'slide-next');
      });
    }, 800);
  };

  const nextSlide = () => {
    const nextIndex = (currentIndex + 1) % slides.length;
    setSlide(nextIndex, 'next');
  };

  const prevSlide = () => {
    const prevIndex = (currentIndex - 1 + slides.length) % slides.length;
    setSlide(prevIndex, 'prev');
  };

  const startAutoPlay = () => {
    if (prefersReducedMotion || autoTimer) {
      return;
    }

    autoTimer = window.setInterval(nextSlide, 6000);
  };

  const stopAutoPlay = () => {
    if (autoTimer) {
      window.clearInterval(autoTimer);
      autoTimer = null;
    }
  };

  const scheduleRestart = () => {
    if (prefersReducedMotion) {
      return;
    }

    if (restartTimer) {
      window.clearTimeout(restartTimer);
    }

    restartTimer = window.setTimeout(startAutoPlay, 8000);
  };

  const handleTouchStart = (e) => {
    touchStartX = e.changedTouches[0].screenX;
  };

  const handleTouchEnd = (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
      stopAutoPlay();
      
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
      
      scheduleRestart();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stopAutoPlay();
      prevSlide();
      scheduleRestart();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stopAutoPlay();
      nextSlide();
      scheduleRestart();
    }
  };

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const index = Number(dot.dataset.slide);
      const direction = index > currentIndex ? 'next' : 'prev';
      setSlide(index, direction);
      stopAutoPlay();
      scheduleRestart();
    });
  });

  slider.addEventListener('mouseenter', stopAutoPlay);
  slider.addEventListener('mouseleave', startAutoPlay);
  slider.addEventListener('touchstart', handleTouchStart, { passive: true });
  slider.addEventListener('touchend', handleTouchEnd, { passive: true });
  slider.addEventListener('keydown', handleKeyDown);
  slider.setAttribute('tabindex', '0');

  setSlide(currentIndex);
  startAutoPlay();
}
