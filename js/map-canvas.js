/**
 * Map Canvas - Terrain visualization
 */
(function() {
  function initMapCanvas() {
    const c = document.getElementById('map-canvas');
    if (!c) return;
    
    const ctx = c.getContext('2d');
    
    function resize() {
      c.width = c.offsetWidth;
      c.height = c.offsetHeight;
      draw();
    }
    
    function draw() {
      const w = c.width;
      const h = c.height;
      
      ctx.clearRect(0, 0, w, h);
      
      // Background
      ctx.fillStyle = '#1a2a1c';
      ctx.fillRect(0, 0, w, h);
      
      // Grid lines
      ctx.strokeStyle = 'rgba(74,103,65,0.3)';
      ctx.lineWidth = 0.5;
      for (let x = 0; x < w; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      
      // Contour lines
      ctx.strokeStyle = 'rgba(201,168,76,0.2)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 5; i++) {
        const r = 30 + i * 28;
        ctx.beginPath();
        ctx.ellipse(w/2, h/2, r * 1.4, r, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      
      // Roads
      ctx.strokeStyle = 'rgba(201,168,76,0.5)';
      ctx.lineWidth = 1.5;
      
      // Road 1 - horizontal
      ctx.beginPath();
      ctx.moveTo(0, h * 0.4);
      ctx.bezierCurveTo(w * 0.3, h * 0.35, w * 0.5, h * 0.45, w, h * 0.4);
      ctx.stroke();
      
      // Road 2 - vertical
      ctx.beginPath();
      ctx.moveTo(w * 0.5, 0);
      ctx.bezierCurveTo(w * 0.48, h * 0.3, w * 0.52, h * 0.4, w * 0.5, h);
      ctx.stroke();
      
      // Location marker
      ctx.fillStyle = 'rgba(201,168,76,0.8)';
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.4, 6, 0, Math.PI * 2);
      ctx.fill();
      
      // Pulse ring
      ctx.strokeStyle = 'rgba(201,168,76,0.4)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.4, 12, 0, Math.PI * 2);
      ctx.stroke();
    }
    
    resize();
    window.addEventListener('resize', resize);
  }
  
  // Wait for CMS
  document.addEventListener('cms-ready', initMapCanvas);
  // Fallback
  if (window.CMS_DATA) {
    initMapCanvas();
  }
})();
