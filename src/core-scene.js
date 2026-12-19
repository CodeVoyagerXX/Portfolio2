/**
 * SYSTEM_CORE — 3D hero object
 * A neon wireframe "data core": icosahedron shell, solid inner crystal,
 * glowing vertex nodes and two orbiting particle rings.
 *
 * - Bundled with esbuild (tree-shaken three.js) into dist/core-scene.js
 * - Loaded after the page is idle, so it never blocks first paint
 * - Drag to spin (with inertia), follows the mouse, speeds up on scroll
 * - Pauses when off-screen or the tab is hidden
 * - Static single frame for prefers-reduced-motion; silently skipped without WebGL
 */
import {
    WebGLRenderer, Scene, PerspectiveCamera, Group,
    IcosahedronGeometry, OctahedronGeometry, EdgesGeometry, BufferGeometry, Float32BufferAttribute,
    LineSegments, Mesh, Points,
    LineBasicMaterial, MeshBasicMaterial, PointsMaterial,
    CanvasTexture, AdditiveBlending, Color, MathUtils,
} from 'three';

const NEON = new Color(0xb1f800);
const NEON_DIM = new Color(0x9bd900);
const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Soft round sprite so points render as glowing dots instead of squares. */
function makeGlowTexture() {
    const size = 64;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext('2d');
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.25, 'rgba(255,255,255,0.8)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    return new CanvasTexture(canvas);
}

function makeOrbit(radius, count, jitter, glowTex, size, opacity) {
    const positions = [];
    for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2;
        const r = radius + (Math.random() - 0.5) * jitter;
        positions.push(Math.cos(a) * r, (Math.random() - 0.5) * jitter * 0.6, Math.sin(a) * r);
    }
    const geo = new BufferGeometry();
    geo.setAttribute('position', new Float32BufferAttribute(positions, 3));
    return new Points(geo, new PointsMaterial({
        color: NEON, size, map: glowTex, transparent: true, opacity,
        depthWrite: false, blending: AdditiveBlending,
    }));
}

export function initCore(host) {
    const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);

    const scene = new Scene();
    const camera = new PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0, 8.2);

    const glowTex = makeGlowTexture();
    const core = new Group();
    scene.add(core);

    // Outer wireframe shell
    const shellGeo = new IcosahedronGeometry(1.6, 1);
    const shell = new LineSegments(
        new EdgesGeometry(shellGeo),
        new LineBasicMaterial({ color: NEON, transparent: true, opacity: 0.55, blending: AdditiveBlending, depthWrite: false })
    );
    core.add(shell);

    // Glowing nodes on every shell vertex
    const nodes = new Points(shellGeo, new PointsMaterial({
        color: NEON, size: 0.16, map: glowTex, transparent: true,
        depthWrite: false, blending: AdditiveBlending,
    }));
    shell.add(nodes);

    // Inner crystal: dark solid + bright edges, counter-rotating
    const innerGeo = new OctahedronGeometry(0.72, 0);
    const inner = new Group();
    inner.add(new Mesh(innerGeo, new MeshBasicMaterial({ color: 0x0c1205, transparent: true, opacity: 0.9 })));
    inner.add(new LineSegments(new EdgesGeometry(innerGeo), new LineBasicMaterial({ color: NEON })));
    core.add(inner);

    // Two tilted particle orbits
    const orbitA = makeOrbit(2.35, 120, 0.12, glowTex, 0.11, 1);
    orbitA.rotation.set(MathUtils.degToRad(72), 0, MathUtils.degToRad(18));
    const orbitB = makeOrbit(2.7, 80, 0.25, glowTex, 0.08, 0.75);
    orbitB.material.color = NEON_DIM;
    orbitB.rotation.set(MathUtils.degToRad(-60), 0, MathUtils.degToRad(-30));
    scene.add(orbitA, orbitB);

    // ---- Sizing ----
    function resize() {
        const { width, height } = host.getBoundingClientRect();
        if (!width || !height) return;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        // Pull the camera back on narrow/tall boxes so the orbits never clip
        camera.position.z = camera.aspect < 1 ? 8.2 / camera.aspect : 8.2;
        camera.updateProjectionMatrix();
        if (!running) renderer.render(scene, camera);
    }
    new ResizeObserver(resize).observe(host);

    // ---- Interaction state ----
    const pointer = { x: 0, y: 0 };          // -1..1 mouse position over the window
    const tilt = { x: 0, y: 0 };             // smoothed tilt toward pointer
    let spinVelocity = 0;                    // extra spin from dragging / scrolling
    let dragging = false;
    let lastDragX = 0;
    let pulse = 0;                           // click "ping" scale bump
    let lastScrollY = window.scrollY;

    window.addEventListener('pointermove', (e) => {
        pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
        if (dragging) {
            spinVelocity += (e.clientX - lastDragX) * 0.0025;
            lastDragX = e.clientX;
        }
    }, { passive: true });

    const canvas = renderer.domElement;
    canvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        lastDragX = e.clientX;
        pulse = 1;
        host.classList.add('is-dragging');
    });
    window.addEventListener('pointerup', () => {
        dragging = false;
        host.classList.remove('is-dragging');
    });

    window.addEventListener('scroll', () => {
        const dy = window.scrollY - lastScrollY;
        lastScrollY = window.scrollY;
        spinVelocity += MathUtils.clamp(dy * 0.0006, -0.05, 0.05);
    }, { passive: true });

    // ---- Render loop (only while visible) ----
    let running = false;
    let onScreen = false;
    let rafId = 0;
    let last = performance.now();

    function frame(now) {
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        const t = now / 1000;

        spinVelocity *= dragging ? 0.85 : 0.95;           // inertia
        tilt.x += (pointer.y * 0.35 - tilt.x) * 0.05;
        tilt.y += (pointer.x * 0.5 - tilt.y) * 0.05;

        core.rotation.y += dt * 0.25 + spinVelocity;
        core.rotation.x = tilt.x;
        core.rotation.z = tilt.y * 0.3;
        inner.rotation.y -= dt * 0.9 + spinVelocity * 1.5;
        inner.rotation.x += dt * 0.4;
        orbitA.rotation.y += dt * 0.35;
        orbitB.rotation.y -= dt * 0.22;

        // Breathing + click pulse
        pulse *= 0.92;
        const s = 1 + Math.sin(t * 1.6) * 0.025 + pulse * 0.12;
        shell.scale.setScalar(s);
        shell.material.opacity = 0.45 + Math.sin(t * 2.2) * 0.1 + pulse * 0.4;

        renderer.render(scene, camera);
        rafId = requestAnimationFrame(frame);
    }

    function updateRunning() {
        const shouldRun = !REDUCED_MOTION && onScreen && !document.hidden;
        if (shouldRun && !running) {
            running = true;
            last = performance.now();
            rafId = requestAnimationFrame(frame);
        } else if (!shouldRun && running) {
            running = false;
            cancelAnimationFrame(rafId);
        }
    }

    new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
        updateRunning();
    }).observe(host);
    document.addEventListener('visibilitychange', updateRunning);

    resize();
    core.rotation.set(0.35, 0.6, 0);
    renderer.render(scene, camera);
    host.classList.add('is-ready');
}

