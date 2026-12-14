/**
 * Portfolio JavaScript
 * Handles counter animations, scroll reveals, smooth scroll, and interactions
 */

(function() {
  'use strict';

  // ========================================
  // Configuration
  // ========================================
  const CONFIG = {
    counterDuration: 2000,
    counterEasing: 'easeOutCubic',
    scrollThreshold: 0.1,
    scrollRootMargin: '0px 0px -50px 0px',
  };

  // ========================================
  // Utility Functions
  // ========================================
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  const parseTarget = (el) => {
    const text = el.dataset.count || el.textContent;
    const match = text.match(/(\d+(?:\.\d+)?)/);
    return match ? parseFloat(match[1]) : 0;
  };

  // ========================================
  // Counter Animation
  // ========================================
  function animateCounter(element) {
    const target = parseTarget(element);
    const suffix = element.textContent.replace(/[\d.]+/, '');
    const isPercentage = suffix.includes('%');
    const isPlus = suffix.includes('+');
    const duration = CONFIG.counterDuration;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);
      const current = Math.floor(target * eased);

      let display = current.toString();
      if (isPercentage) display += '%';
      if (isPlus) display += '+';

      element.textContent = display;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  // ========================================
  // Intersection Observer for Scroll Animations
  // ========================================
  function createScrollObserver() {
    const options = {
      root: null,
      rootMargin: CONFIG.scrollRootMargin,
      threshold: CONFIG.scrollThreshold,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          observer.unobserve(entry.target);
        }
      });
    }, options);

    return observer;
  }

  function observeElements(observer, selector) {
    document.querySelectorAll(selector).forEach((el, index) => {
      // Add stagger delay classes
      const delayClass = `delay-${Math.min(index + 1, 6)}`;
      el.classList.add(delayClass);
      observer.observe(el);
    });
  }

  // ========================================
  // Smooth Scroll for Anchor Links
  // ========================================
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const headerHeight = document.querySelector('.header').offsetHeight;
          const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth',
          });

          // Update URL without scrolling
          history.pushState(null, '', targetId);
        }
      });
    });
  }

  // ========================================
  // Header Scroll Effect
  // ========================================
  function initHeaderScroll() {
    const header = document.querySelector('.header');
    let lastScroll = 0;
    const threshold = 100;

    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;

      if (currentScroll > threshold) {
        header.style.boxShadow = 'var(--shadow-md)';
        header.style.background = 'rgba(10, 15, 26, 0.95)';
      } else {
        header.style.boxShadow = 'none';
        header.style.background = 'rgba(10, 15, 26, 0.9)';
      }

      lastScroll = currentScroll;
    }, { passive: true });
  }

  // ========================================
  // Project Card Hover Effects
  // ========================================
  function initProjectCards() {
    const cards = document.querySelectorAll('.project-card');

    cards.forEach((card) => {
      card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-8px)';
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
      });
    });
  }

  // ========================================
  // Skill Level Badge Colors
  // ========================================
  function initSkillBadges() {
    const badges = document.querySelectorAll('.skill-item__level');

    badges.forEach((badge) => {
      const level = badge.textContent.trim().toLowerCase();
      badge.classList.remove('level-expert', 'level-advanced', 'level-intermediate', 'level-beginner');

      switch (level) {
        case 'expert':
          badge.classList.add('level-expert');
          break;
        case 'advanced':
          badge.classList.add('level-advanced');
          break;
        case 'intermediate':
          badge.classList.add('level-intermediate');
          break;
        case 'beginner':
          badge.classList.add('level-beginner');
          break;
      }
    });
  }

  // ========================================
  // Add Dynamic Styles for Skill Badges
  // ========================================
  function injectSkillBadgeStyles() {
    const style = document.createElement('style');
    style.textContent = `
      .skill-item__level.level-expert {
        background: var(--color-primary-muted);
        color: var(--color-primary);
      }
      .skill-item__level.level-advanced {
        background: var(--color-secondary);
        color: white;
      }
      .skill-item__level.level-intermediate {
        background: var(--color-accent);
        color: var(--color-bg);
      }
      .skill-item__level.level-beginner {
        background: var(--color-text-subtle);
        color: var(--color-bg);
      }
    `;
    document.head.appendChild(style);
  }

  // ========================================
  // Typing Effect for Hero (Optional Enhancement)
  // ========================================
  function initTypingEffect() {
    const subtitle = document.querySelector('.hero__subtitle');
    if (!subtitle) return;

    const text = subtitle.textContent;
    subtitle.textContent = '';
    subtitle.style.borderRight = '2px solid var(--color-primary)';

    let i = 0;
    const speed = 30;

    function type() {
      if (i < text.length) {
        subtitle.textContent += text.charAt(i);
        i++;
        setTimeout(type, speed);
      } else {
        // Blinking cursor effect
        setInterval(() => {
          subtitle.style.borderRight = subtitle.style.borderRight === '2px solid var(--color-primary)'
            ? '2px solid transparent'
            : '2px solid var(--color-primary)';
        }, 500);
      }
    }

    // Start after hero animations
    setTimeout(type, 1000);
  }

  // ========================================
  // Initialize Everything
  // ========================================
  function init() {
    // Inject dynamic styles
    injectSkillBadgeStyles();

    // Initialize components
    initSmoothScroll();
    initHeaderScroll();
    initProjectCards();
    initSkillBadges();

    // Set up scroll observer
    const scrollObserver = createScrollObserver();

    // Observe elements for scroll animations
    observeElements(scrollObserver, '.section__title');
    observeElements(scrollObserver, '.about__text p');
    observeElements(scrollObserver, '.highlight');
    observeElements(scrollObserver, '.skill-category');
    observeElements(scrollObserver, '.project-card');
    observeElements(scrollObserver, '.contact__link');

    // Counter animation for hero stats
    const statObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const stats = entry.target.querySelectorAll('.stat__value');
          stats.forEach((stat) => animateCounter(stat));
          statObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    const heroStats = document.querySelector('.hero__stats');
    if (heroStats) {
      statObserver.observe(heroStats);
    }

    // Optional: Typing effect (uncomment to enable)
    // initTypingEffect();

    // Add loaded class for CSS transitions
    document.body.classList.add('loaded');
  }

  // ========================================
  // Start when DOM is ready
  // ========================================
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // ========================================
  // Expose for debugging (optional)
  // ========================================
  window.Portfolio = {
    animateCounter,
    init,
  };
})();