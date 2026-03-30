/**
 * Scroll Animations with GSAP
 */
(function() {
  // Wait for CMS data
  function initAnimations() {
    gsap.registerPlugin(ScrollTrigger);
    
    // Hero animations (called from loader)
    window.initHeroAnimations = function() {
      const tl = gsap.timeline();
      tl.to('.hero-badge', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
        .to('.hero-title .word', { y: '0%', duration: 1, ease: 'power4.out', stagger: 0.08 }, '-=0.4')
        .to('.hero-sub', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
        .to('.hero-cta', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.4')
        .to('#heroScroll', { opacity: 1, duration: 0.6 }, '-=0.2')
        .from('nav', { opacity: 0, y: -20, duration: 0.6 }, 0.5);
    };
    
    // Intro image parallax
    gsap.to('#introImg img', {
      scrollTrigger: { trigger: '#intro', start: 'top bottom', end: 'bottom top', scrub: true },
      y: -60, ease: 'none'
    });
    gsap.from('#introImg', {
      scrollTrigger: { trigger: '#intro', start: 'top 80%' },
      opacity: 0, x: -60, duration: 1.2, ease: 'power3.out'
    });
    gsap.from('#introImg .intro-img-accent, #introImg .intro-img-num', {
      scrollTrigger: { trigger: '#intro', start: 'top 80%' },
      opacity: 0, scale: 0.8, duration: 1, ease: 'power3.out', delay: 0.4
    });
    gsap.from('.intro-right > *', {
      scrollTrigger: { trigger: '#intro', start: 'top 75%' },
      opacity: 0, y: 40, duration: 0.9, stagger: 0.15, ease: 'power3.out'
    });
    
    // Counters
    document.querySelectorAll('.stat-num').forEach(el => {
      const target = parseInt(el.dataset.count);
      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        onEnter: () => {
          gsap.to({ val: 0 }, {
            val: target,
            duration: 1.8,
            ease: 'power2.out',
            onUpdate: function() {
              el.textContent = Math.round(this.targets()[0].val);
            }
          });
        }
      });
    });
    
    // Features
    gsap.from('.feat-card', {
      scrollTrigger: { trigger: '#features', start: 'top 75%' },
      opacity: 0, y: 60, duration: 0.8, stagger: 0.1, ease: 'power3.out'
    });
    
    // Gallery reveal
    gsap.from('.gallery-item', {
      scrollTrigger: { trigger: '#gallery', start: 'top 80%' },
      opacity: 0, y: 80, duration: 0.9, stagger: 0.12, ease: 'power3.out'
    });
    
    // Gallery horizontal drag
    const galleryTrack = document.getElementById('galleryTrack');
    let isDragging = false, startX, scrollLeft;
    
    galleryTrack.addEventListener('mousedown', e => {
      isDragging = true;
      startX = e.pageX - galleryTrack.offsetLeft;
      scrollLeft = galleryTrack.parentElement.scrollLeft;
      galleryTrack.style.cursor = 'grabbing';
    });
    
    document.addEventListener('mouseup', () => {
      isDragging = false;
      galleryTrack.style.cursor = 'grab';
    });
    
    galleryTrack.addEventListener('mouseleave', () => {
      isDragging = false;
      galleryTrack.style.cursor = 'grab';
    });
    
    document.addEventListener('mousemove', e => {
      if (!isDragging) return;
      e.preventDefault();
      const x = e.pageX - galleryTrack.offsetLeft;
      const walk = (x - startX) * 1.5;
      galleryTrack.parentElement.scrollLeft = scrollLeft - walk;
    });
    
    // Experience section
    gsap.from('.exp-inner > *', {
      scrollTrigger: { trigger: '#experience', start: 'top 70%' },
      opacity: 0, x: -50, duration: 1, stagger: 0.15, ease: 'power3.out'
    });
    gsap.from('.exp-act-card', {
      scrollTrigger: { trigger: '.exp-activities', start: 'top 80%' },
      opacity: 0, x: -60, duration: 0.9, stagger: 0.15, ease: 'power3.out'
    });
    
    // Location
    gsap.from('#locMap', {
      scrollTrigger: { trigger: '#location', start: 'top 75%' },
      opacity: 0, scale: 0.95, duration: 1.2, ease: 'power3.out'
    });
    gsap.from('.loc-right > *', {
      scrollTrigger: { trigger: '#location', start: 'top 75%' },
      opacity: 0, x: 50, duration: 1, stagger: 0.15, ease: 'power3.out'
    });
    
    // Booking
    gsap.from('.booking-inner > *', {
      scrollTrigger: { trigger: '#booking', start: 'top 70%' },
      opacity: 0, y: 60, duration: 1, stagger: 0.2, ease: 'power3.out'
    });
    
    // Nav blend mode change
    ScrollTrigger.create({
      start: 'top -80',
      onUpdate: self => {
        document.getElementById('nav').style.mixBlendMode = self.progress > 0 ? 'normal' : 'difference';
      }
    });
    
    // Hero parallax on scroll
    gsap.to('.hero-content', {
      scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true },
      y: 200, opacity: 0
    });
    
    // Section labels stagger
    gsap.utils.toArray('.section-label').forEach(el => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: 'top 85%' },
        opacity: 0, x: -20, duration: 0.7
      });
    });
  }
  
  // Wait for CMS
  document.addEventListener('cms-ready', initAnimations);
  // Fallback
  if (window.CMS_DATA) {
    initAnimations();
  }
})();
