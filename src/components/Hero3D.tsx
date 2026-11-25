// Hero3D — VidyaSathi's first-load 3D signature: a mentorship constellation.
// A gold mentor star at the centre, skill nodes orbiting it on glowing paths,
// floating books drifting between them — the senior at the centre of the orbit.
// Three.js r160 UMD via jsDelivr, loaded on demand. Auto-starts on mount;
// if the CDN is unreachable this renders nothing and the page is unchanged.
// Drag to spin. Pauses on prefers-reduced-motion or a hidden tab.
import { useEffect, useRef, type CSSProperties } from 'react';

const THREE_CDN = 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js';

function loadThree(): Promise<any> {
  if (typeof window === 'undefined') return Promise.resolve(null);
  const w = window as any;
  if (w.THREE) return Promise.resolve(w.THREE);
  return new Promise((resolve) => {
    const s = document.createElement('script');
    s.src = THREE_CDN;
    s.onload = () => resolve((window as any).THREE || null);
    s.onerror = () => resolve(null); // guarded no-op
    document.head.appendChild(s);
  });
}

function buildScene(THREE: any) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 2, 0.1, 100);
  camera.position.set(0, 3.2, 10.5);
  camera.lookAt(0, 1.2, 0);

  scene.add(new THREE.AmbientLight(0xffffff, 0.75));
  const key = new THREE.DirectionalLight(0xffffff, 1.1);
  key.position.set(5, 9, 6);
  scene.add(key);
  const goldWash = new THREE.PointLight(0xffd600, 1.4, 16);
  goldWash.position.set(0, 3, 2);
  scene.add(goldWash);

  const rig = new THREE.Group();
  scene.add(rig);

  // Mentor star — gold icosahedron core + glow shell
  const star = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.05, 1),
    new THREE.MeshStandardMaterial({ color: 0xffd600, emissive: 0xffd600, emissiveIntensity: 0.55, roughness: 0.3, metalness: 0.4, flatShading: true })
  );
  star.position.y = 1.6;
  rig.add(star);
  const shell = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.45, 1),
    new THREE.MeshBasicMaterial({ color: 0xffd600, wireframe: true, transparent: true, opacity: 0.35 })
  );
  shell.position.y = 1.6;
  rig.add(shell);

  // Orbit rings
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xffd600, transparent: true, opacity: 0.28 });
  [2.6, 3.6, 4.6].forEach((r, i) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.02, 8, 90), ringMat);
    ring.rotation.x = Math.PI / 2 + (i - 1) * 0.22;
    ring.position.y = 1.6;
    rig.add(ring);
  });

  // Skill nodes orbiting the star, each with a line back to it
  const nodeColors = [0x3b82f6, 0x22c55e, 0xf97316, 0xa855f7, 0xef4444, 0x14b8a6];
  const nodes: any[] = [];
  const lineMat = new THREE.LineBasicMaterial({ color: 0xffd600, transparent: true, opacity: 0.4 });
  for (let i = 0; i < 6; i++) {
    const g = new THREE.Group();
    const node = new THREE.Mesh(
      new THREE.SphereGeometry(0.34, 20, 20),
      new THREE.MeshStandardMaterial({ color: nodeColors[i], emissive: nodeColors[i], emissiveIntensity: 0.5, roughness: 0.3 })
    );
    g.add(node);
    const halo = new THREE.Mesh(
      new THREE.SphereGeometry(0.5, 16, 16),
      new THREE.MeshBasicMaterial({ color: nodeColors[i], wireframe: true, transparent: true, opacity: 0.3 })
    );
    g.add(halo);
    const lineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 1.6, 0),
      new THREE.Vector3(0, 0, 0),
    ]);
    const line = new THREE.Line(lineGeo, lineMat);
    rig.add(line); // line lives in rig space, endpoints set every tick
    g.userData = { radius: 2.6 + (i % 3), speed: 0.22 + (i % 3) * 0.07, angle: (i / 6) * Math.PI * 2, y: 1.6 + Math.sin(i * 1.7) * 0.9, line };
    rig.add(g);
    nodes.push(g);
  }

  // Floating books — small gold-edged boxes drifting between orbits
  const books: any[] = [];
  const bookGeo = new THREE.BoxGeometry(0.55, 0.12, 0.75);
  const bookColors = [0xffd600, 0xffffff, 0x3b82f6];
  for (let i = 0; i < 8; i++) {
    const book = new THREE.Mesh(
      bookGeo,
      new THREE.MeshStandardMaterial({ color: bookColors[i % 3], roughness: 0.6 })
    );
    const a = (i / 8) * Math.PI * 2;
    book.position.set(Math.cos(a) * (3.0 + (i % 2)), 0.4 + (i % 4) * 0.9, Math.sin(a) * (3.0 + (i % 2)));
    book.rotation.set(Math.random() * 0.6, Math.random() * Math.PI, Math.random() * 0.4);
    book.userData = { phase: i * 0.8, baseY: book.position.y, spin: 0.1 + (i % 3) * 0.05 };
    rig.add(book);
    books.push(book);
  }

  function tick(t: number) {
    star.rotation.y = t * 0.3;
    star.rotation.x = Math.sin(t * 0.4) * 0.15;
    shell.rotation.y = -t * 0.2;
    shell.rotation.z = t * 0.12;
    nodes.forEach((g: any) => {
      const a = g.userData.angle + t * g.userData.speed;
      const x = Math.cos(a) * g.userData.radius;
      const z = Math.sin(a) * g.userData.radius;
      const y = g.userData.y + Math.sin(t * 0.8 + a) * 0.25;
      g.position.set(x, y, z);
      const lp = g.userData.line.geometry.attributes.position;
      lp.setXYZ(0, 0, 1.6, 0);
      lp.setXYZ(1, x, y, z);
      lp.needsUpdate = true;
    });
    books.forEach((b: any) => {
      b.position.y = b.userData.baseY + Math.sin(t * 0.7 + b.userData.phase) * 0.2;
      b.rotation.y += b.userData.spin * 0.016;
    });
  }
  return { scene, camera, rig, tick };
}

export default function Hero3D({ className = '', style, label = '3D mentorship constellation — drag to spin' }: { className?: string; style?: CSSProperties; label?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let cancelled = false;
    let raf: number | null = null;
    let renderer: any = null;
    let disposeFns: Array<() => void> = [];
    let clock: any = null;

    loadThree().then((THREE: any) => {
      if (cancelled || !THREE || !canvasRef.current || !wrapRef.current) return;
      try {
        renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, antialias: true, alpha: true });
      } catch (e) { return; }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      const { scene, camera, rig, tick } = buildScene(THREE);
      const wrap = wrapRef.current;
      const canvas = canvasRef.current;
      clock = new THREE.Clock();

      let targetRotY = 0, rotY = 0, dragging = false, lastX = 0, lastY = 0, tiltX = 0, targetTilt = 0;
      const onDown = (e: PointerEvent) => { dragging = true; lastX = e.clientX; lastY = e.clientY; canvas.setPointerCapture(e.pointerId); };
      const onMove = (e: PointerEvent) => {
        if (!dragging) return;
        targetRotY += (e.clientX - lastX) * 0.008;
        targetTilt = Math.max(-0.2, Math.min(0.3, targetTilt + (e.clientY - lastY) * 0.004));
        lastX = e.clientX; lastY = e.clientY;
      };
      const onUp = () => { dragging = false; };
      canvas.addEventListener('pointerdown', onDown);
      canvas.addEventListener('pointermove', onMove);
      (['pointerup', 'pointercancel', 'pointerleave'] as const).forEach((ev) => canvas.addEventListener(ev, onUp));

      const resize = () => {
        const w = wrap.clientWidth, h = wrap.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
      if (ro) ro.observe(wrap);
      window.addEventListener('resize', resize);

      const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const frame = () => {
        raf = null;
        const t = clock.getElapsedTime();
        if (!reduced()) {
          rotY += (targetRotY - rotY) * 0.06;
          tiltX += (targetTilt - tiltX) * 0.06;
          rig.rotation.y = rotY + Math.sin(t * 0.08) * 0.05;
          rig.rotation.x = tiltX;
          tick(t);
          renderer.render(scene, camera);
          if (!document.hidden) raf = requestAnimationFrame(frame);
        } else {
          renderer.render(scene, camera); // one static frame
        }
      };
      const kick = () => { if (raf === null && !document.hidden) raf = requestAnimationFrame(frame); };
      const onVis = () => { if (!document.hidden) { clock.getDelta(); kick(); } };
      document.addEventListener('visibilitychange', onVis);
      kick();
      if (reduced()) renderer.render(scene, camera);

      disposeFns = [
        () => { if (raf !== null) cancelAnimationFrame(raf); },
        () => canvas.removeEventListener('pointerdown', onDown),
        () => canvas.removeEventListener('pointermove', onMove),
        () => (['pointerup', 'pointercancel', 'pointerleave'] as const).forEach((ev) => canvas.removeEventListener(ev, onUp)),
        () => { if (ro) ro.disconnect(); },
        () => window.removeEventListener('resize', resize),
        () => document.removeEventListener('visibilitychange', onVis),
        () => { try { renderer.dispose(); } catch (e) { /* noop */ } },
      ];
    });

    return () => {
      cancelled = true;
      disposeFns.forEach((fn) => { try { fn(); } catch (e) { /* noop */ } });
    };
  }, []);

  return (
    <div ref={wrapRef} className={className} style={style} aria-hidden="true">
      <canvas ref={canvasRef} aria-label={label} style={{ display: 'block', width: '100%', height: '100%', touchAction: 'pan-y', cursor: 'grab' }} />
    </div>
  );
}
