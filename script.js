document.addEventListener('DOMContentLoaded', () => {
  // === Element References (support multiple id variants) ===
  const heading = document.querySelector('#mainHeading, #main-heading');
  const menuToggle = document.getElementById('menuToggle');
  const popupMenu = document.getElementById('popupMenu');
  const closeMenu = document.getElementById('closeMenu');

  // === Heading Glow Animation ===
  if (heading) heading.classList.add('glow');

  // === Scroll Reveal Animation ===
  const revealSections = document.querySelectorAll('.header, .container, footer, .saint');
  if (revealSections.length) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealSections.forEach(section => {
      section.style.opacity = '0';
      section.style.transform = 'translateY(40px)';
      section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
      observer.observe(section);
    });
  }

  // === Popup Menu Toggle (robust) ===
  if (menuToggle && popupMenu) {
    const openPopup = () => {
      popupMenu.classList.add('open');
      popupMenu.setAttribute('aria-hidden', 'false');
      menuToggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    };

    const closePopup = () => {
      popupMenu.classList.remove('open');
      popupMenu.setAttribute('aria-hidden', 'true');
      menuToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };

    menuToggle.addEventListener('click', () => {
      if (popupMenu.classList.contains('open')) {
        closePopup();
      } else {
        openPopup();
      }
    });

    if (closeMenu) closeMenu.addEventListener('click', closePopup);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && popupMenu.classList.contains('open')) {
        closePopup();
      }
    });

    document.addEventListener('click', (e) => {
      if (
        popupMenu.classList.contains('open') &&
        !popupMenu.contains(e.target) &&
        !menuToggle.contains(e.target)
      ) {
        closePopup();
      }
    });
  }

  // === Image enhancements: lazy loading + loading class + container wrap ===
  const images = document.querySelectorAll('img.saint-image');
  images.forEach(img => {
    if (!img.hasAttribute('loading')) img.loading = 'lazy';

    img.classList.add('loading');

    img.addEventListener('load', () => img.classList.remove('loading'));

    img.addEventListener('error', function () {
      if (this.src && !this.src.endsWith('fallback.jpg')) {
        this.src = 'images/fallback.jpg';
      }
      this.classList.remove('loading');
    });

    if (!img.parentElement.classList.contains('saint-image-container')) {
      const container = document.createElement('div');
      container.className = 'saint-image-container';
      img.parentNode.insertBefore(container, img);
      container.appendChild(img);
    }
  });
});