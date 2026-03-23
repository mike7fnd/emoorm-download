/* ============================================================
   EMOORM — Interaction Layer
   Scroll animations, sticky bar, and download simulation
   ============================================================ */

(function () {
  'use strict';

  // ---- Intersection Observer: Fade-in on scroll ----
  const animatedSections = document.querySelectorAll(
    '.about, .features, .preview'
  );

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-on-scroll', 'is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    animatedSections.forEach((section) => {
      section.classList.add('animate-on-scroll');
      observer.observe(section);
    });
  } else {
    // Fallback: just show everything
    animatedSections.forEach((s) => s.classList.add('animate-on-scroll', 'is-visible'));
  }

  // ---- Sticky download bar (mobile) ----
  const stickyBar = document.getElementById('stickyBar');
  const header = document.querySelector('.app-header');

  if (stickyBar && header) {
    const stickyObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          stickyBar.classList.remove('is-visible');
          stickyBar.setAttribute('aria-hidden', 'true');
        } else {
          stickyBar.classList.add('is-visible');
          stickyBar.setAttribute('aria-hidden', 'false');
        }
      },
      { threshold: 0 }
    );
    stickyObserver.observe(header);
  }

  // ---- Download button — triggers real APK download + visual feedback ----
  const downloadButtons = document.querySelectorAll('.btn--download');

  downloadButtons.forEach((btn) => {
    btn.addEventListener('click', function (e) {
      // Allow the default <a download> behaviour so the APK actually downloads.
      // We only add visual feedback on top of it.

      // Prevent double clicks
      if (btn.classList.contains('is-downloading')) {
        e.preventDefault();
        return;
      }

      const originalHTML = btn.innerHTML;
      btn.classList.add('is-downloading');

      // Show spinner feedback
      btn.innerHTML = `
        <svg class="btn__spinner" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="2" stroke-dasharray="30 10" stroke-linecap="round">
            <animateTransform attributeName="transform" type="rotate" from="0 8 8" to="360 8 8" dur="0.8s" repeatCount="indefinite"/>
          </circle>
        </svg>
        Downloading…
      `;
      btn.style.pointerEvents = 'none';
      btn.style.opacity = '0.75';

      setTimeout(() => {
        btn.innerHTML = `
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 8.5l3.5 3.5L13 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          Done!
        `;
        btn.style.backgroundColor = '#34c759';
        btn.style.boxShadow = '0 2px 8px rgba(52,199,89,0.3)';

        setTimeout(() => {
          btn.innerHTML = originalHTML;
          btn.style.pointerEvents = '';
          btn.style.opacity = '';
          btn.style.backgroundColor = '';
          btn.style.boxShadow = '';
          btn.classList.remove('is-downloading');
        }, 2000);
      }, 1500);
    });
  });

  // ---- Smooth horizontal drag scroll for preview ----
  const track = document.getElementById('previewTrack');

  if (track) {
    let isDown = false;
    let startX;
    let scrollLeft;

    track.addEventListener('mousedown', (e) => {
      isDown = true;
      track.style.cursor = 'grabbing';
      startX = e.pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
    });

    track.addEventListener('mouseleave', () => {
      isDown = false;
      track.style.cursor = '';
    });

    track.addEventListener('mouseup', () => {
      isDown = false;
      track.style.cursor = '';
    });

    track.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - track.offsetLeft;
      const walk = (x - startX) * 1.5;
      track.scrollLeft = scrollLeft - walk;
    });
  }
})();
