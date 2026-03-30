/**
 * Three.js Scenes
 * Hero particles, Experience mesh, Booking rings
 */

/**
 * Hero Canvas - Particle field with wireframe mountains
 */
function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, canvas.offsetWidth / canvas.offsetHeight, 0.1, 1000);
  camera.position.z = 5;

  // Particle field — fireflies / stars
  const count = 1800;
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const colors = new Float32Array(count * 3);
  
  for (let i = 0; i < count; i++) {
    positions[i*3] = (Math.random() - 0.5) * 20;
    positions[i*3+1] = (Math.random() - 0.5) * 20;
    positions[i*3+2] = (Math.random() - 0.5) * 10;
    sizes[i] = Math.random() * 3 + 0.5;
    
    const isGold = Math.random() < 0.15;
    if (isGold) {
      colors[i*3] = 0.78;
      colors[i*3+1] = 0.66;
      colors[i*3+2] = 0.30;
    } else {
      const b = 0.3 + Math.random() * 0.4;
      colors[i*3] = b * 0.6;
      colors[i*3+1] = b;
      colors[i*3+2] = b * 0.6;
    }
  }
  
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const mat = new THREE.ShaderMaterial({
    vertexColors: true,
    transparent: true,
    uniforms: { time: { value: 0 } },
    vertexShader: `
      attribute float size;
      varying vec3 vColor;
      uniform float time;
      void main() {
        vColor = color;
        vec3 pos = position;
        pos.y += sin(time * 0.3 + position.x * 0.8) * 0.08;
        pos.x += cos(time * 0.2 + position.z * 0.6) * 0.05;
        vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
        gl_PointSize = size * (300.0 / -mvPos.z);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      void main() {
        float d = distance(gl_PointCoord, vec2(0.5));
        if (d > 0.5) discard;
        float alpha = 1.0 - smoothstep(0.0, 0.5, d);
        gl_FragColor = vec4(vColor, alpha * 0.7);
      }
    `
  });

  const particles = new THREE.Points(geo, mat);
  scene.add(particles);

  // Wireframe mountain silhouette
  const mGeo = new THREE.BufferGeometry();
  const mVerts = [];
  const peaks = [[-8,0,-2],[-4,3,-1],[0,4.5,0],[4,3,-1],[8,0,-2]];
  
  for (let i = 0; i < peaks.length - 1; i++) {
    mVerts.push(...peaks[i], ...peaks[i+1]);
  }
  mVerts.push(-8,-3,-2,...peaks[0]);
  mVerts.push(8,-3,-2,...peaks[peaks.length-1]);
  mVerts.push(-8,-3,-2, 8,-3,-2);
  
  mGeo.setAttribute('position', new THREE.Float32BufferAttribute(mVerts, 3));
  const mMat = new THREE.LineBasicMaterial({ 
    color: 0x3a5c3a, 
    transparent: true, 
    opacity: 0.3 
  });
  scene.add(new THREE.LineSegments(mGeo, mMat));

  let t = 0;
  let mx2 = 0, my2 = 0;
  
  document.addEventListener('mousemove', e => {
    mx2 = (e.clientX / window.innerWidth - 0.5) * 2;
    my2 = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  function render() {
    requestAnimationFrame(render);
    t += 0.01;
    mat.uniforms.time.value = t;
    particles.rotation.y = mx2 * 0.05 + t * 0.01;
    particles.rotation.x = my2 * 0.03;
    renderer.render(scene, camera);
  }
  render();

  window.addEventListener('resize', () => {
    renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);
    camera.aspect = canvas.offsetWidth / canvas.offsetHeight;
    camera.updateProjectionMatrix();
  });
}

/**
 * Experience Canvas - Flowing organic mesh
 */
function initExpCanvas() {
  const canvas = document.getElementById('exp-canvas');
  if (!canvas) return;
  
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, canvas.offsetWidth / canvas.offsetHeight, 0.1, 1000);
  camera.position.z = 4;

  // Flowing organic mesh
  const geo = new THREE.PlaneGeometry(12, 12, 40, 40);
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    wireframe: true,
    uniforms: { time: { value: 0 } },
    vertexShader: `
      uniform float time;
      varying float vElevation;
      void main() {
        vec4 mPos = modelMatrix * vec4(position, 1.0);
        float elev = sin(mPos.x * 0.6 + time * 0.8) * 0.4
                   + sin(mPos.y * 0.5 + time * 0.6) * 0.3
                   + sin((mPos.x + mPos.y) * 0.4 + time * 0.4) * 0.2;
        mPos.z += elev;
        vElevation = elev;
        gl_Position = projectionMatrix * viewMatrix * mPos;
      }
    `,
    fragmentShader: `
      varying float vElevation;
      void main() {
        float t = (vElevation + 0.9) / 1.8;
        vec3 low = vec3(0.16, 0.24, 0.17);
        vec3 high = vec3(0.79, 0.66, 0.30);
        gl_FragColor = vec4(mix(low, high, t), 0.3);
      }
    `
  });
  
  const mesh = new THREE.Mesh(geo, mat);
  mesh.rotation.x = -0.6;
  mesh.position.y = -1;
  scene.add(mesh);

  let t = 0;
  
  function render() {
    requestAnimationFrame(render);
    t += 0.008;
    mat.uniforms.time.value = t;
    renderer.render(scene, camera);
  }
  render();

  window.addEventListener('resize', () => {
    renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);
    camera.aspect = canvas.offsetWidth / canvas.offsetHeight;
    camera.updateProjectionMatrix();
  });
}

/**
 * Booking Canvas - Ring of floating triangles
 */
function initBookingCanvas() {
  const canvas = document.getElementById('booking-canvas');
  if (!canvas) return;
  
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, canvas.offsetWidth / canvas.offsetHeight, 0.1, 100);
  camera.position.z = 6;

  // Ring of floating triangles
  const triangles = [];
  for (let i = 0; i < 30; i++) {
    const g = new THREE.TetrahedronGeometry(0.08 + Math.random() * 0.12);
    const m = new THREE.MeshBasicMaterial({
      color: Math.random() < 0.3 ? 0xc9a84c : 0x2a3d2e,
      transparent: true,
      opacity: 0.4,
      wireframe: true
    });
    const mesh = new THREE.Mesh(g, m);
    const angle = (i / 30) * Math.PI * 2;
    const r = 3 + Math.random() * 2;
    mesh.position.set(
      Math.cos(angle) * r,
      (Math.random() - 0.5) * 3,
      Math.sin(angle) * r * 0.3
    );
    mesh.userData = {
      speed: 0.2 + Math.random() * 0.4,
      offset: Math.random() * Math.PI * 2
    };
    scene.add(mesh);
    triangles.push(mesh);
  }

  let t = 0;
  
  function render() {
    requestAnimationFrame(render);
    t += 0.01;
    
    triangles.forEach(m => {
      m.rotation.x += 0.005 * m.userData.speed;
      m.rotation.y += 0.008 * m.userData.speed;
      m.position.y += Math.sin(t * m.userData.speed + m.userData.offset) * 0.002;
    });
    
    renderer.render(scene, camera);
  }
  render();
}

// Initialize all scenes
function initThreeScenes() {
  initHeroCanvas();
  initExpCanvas();
  initBookingCanvas();
}

// Wait for CMS to be ready
document.addEventListener('cms-ready', initThreeScenes);
// Fallback if CMS already loaded
if (window.CMS_DATA) {
  initThreeScenes();
}
