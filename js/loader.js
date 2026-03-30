/**
 * Loader Animation
 */
(function() {
  gsap.registerPlugin(ScrollTrigger);
  
  const loaderBar = document.getElementById('loaderBar');
  const loaderText = document.getElementById('loaderText');
  
  let prog = 0;
  const loaderInterval = setInterval(() => {
    prog += Math.random() * 8 + 2;
    if (prog >= 100) {
      prog = 100;
      clearInterval(loaderInterval);
    }
    loaderBar.style.width = prog + '%';
  }, 80);
  
  gsap.to(loaderText, {
    opacity: 1,
    duration: 0.8,
    delay: 0.2
  });
  
  gsap.to('#loader', {
    opacity: 0,
    duration: 0.8,
    delay: 2.4,
    onComplete: () => {
      document.getElementById('loader').style.display = 'none';
      initHeroAnimations();
    }
  });
})();
