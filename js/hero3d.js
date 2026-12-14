/**
 * Hero 3D scene — floating abstract objects, soft studio lighting,
 * mouse parallax and a light particle field.
 * Self-contained: any failure (no WebGL etc.) just leaves the CSS backdrop.
 */
import * as THREE from '../vendor/three.module.min.js';

const COLORS = { orange: 0xff6a13, red: 0xd62718, ink: 0x161412, paper: 0xf5f2ec };

export function initHero3D(container, { reducedMotion = false, isDark = false } = {}) {
    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
        if (!renderer.getContext()) throw new Error('no webgl');
    } catch (err) {
        return null;
    }

    const small = () => window.innerWidth < 760;
    const dprCap = () => (small() ? 1.5 : 1.75);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap()));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 60);
    camera.position.set(0, 0, 11);

    /* ---------- Studio environment for glossy reflections ---------- */
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.add(new THREE.Mesh(new THREE.BoxGeometry(30, 30, 30), new THREE.MeshBasicMaterial({ color: 0xcfc6b6, side: THREE.BackSide })));
    const panel = (hex, k, w, h, x, y, z) => {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k), side: THREE.DoubleSide }));
        m.position.set(x, y, z); m.lookAt(0, 0, 0); envScene.add(m);
    };
    panel(0xffffff, 9, 12, 7, -8, 8, 8);
    panel(0xffffff, 4, 14, 2, 0, 11, -5);
    panel(0xff7a2b, 6, 8, 5, 10, -2, 5);
    panel(0x161412, 1, 10, 10, -11, -5, -3);
    scene.environment = pmrem.fromScene(envScene, 0.035).texture;
    pmrem.dispose();

    scene.add(new THREE.HemisphereLight(0xfff4e6, 0x8a7b68, 0.7));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(-4, 6, 8);
    scene.add(key);
    const rim = new THREE.PointLight(COLORS.orange, 40, 22, 1.6);
    rim.position.set(6, -2, 3);
    scene.add(rim);

    /* ---------- Materials ---------- */
    const mat = {
        orange: new THREE.MeshPhysicalMaterial({ color: COLORS.orange, roughness: 0.26, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.12 }),
        red: new THREE.MeshPhysicalMaterial({ color: COLORS.red, roughness: 0.22, metalness: 0.0, clearcoat: 1, clearcoatRoughness: 0.1 }),
        paper: new THREE.MeshStandardMaterial({ color: COLORS.paper, roughness: 0.55, metalness: 0.0 }),
        ink: new THREE.MeshStandardMaterial({ color: 0x24201d, roughness: 0.28, metalness: 0.85 })
    };
    const wireMat = new THREE.LineBasicMaterial({ color: isDark ? 0xf3efe8 : COLORS.ink, transparent: true, opacity: 0.5 });

    const seg = small() ? 0.6 : 1;
    const rig = new THREE.Group();
    scene.add(rig);
    const items = [];
    const add = (obj, { x, y, z, spin = [0, 0, 0], bob = 0.12, speed = 0.6, depth = 1 }) => {
        obj.position.set(x, y, z);
        obj.userData = { base: new THREE.Vector3(x, y, z), spin, bob, speed, phase: Math.random() * 6.28, depth };
        rig.add(obj); items.push(obj);
        return obj;
    };

    // 1 — hero torus (orange)
    add(new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.42, Math.round(32 * seg), Math.round(96 * seg)), mat.orange),
        { x: 1.05, y: 1.6, z: -0.9, spin: [0.12, 0.2, 0.05], bob: 0.1, speed: 0.5, depth: 1.0 });

    // 2 — wireframe icosahedron enclosing the composition
    const ico = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(2.3, 1)), wireMat);
    add(ico, { x: 0.1, y: 0.15, z: -1.2, spin: [0.04, -0.07, 0.02], bob: 0.05, speed: 0.3, depth: 0.4 });

    // 3 — red glossy sphere
    add(new THREE.Mesh(new THREE.SphereGeometry(0.46, Math.round(48 * seg), Math.round(32 * seg)), mat.red),
        { x: -1.9, y: -1.35, z: 1.4, spin: [0, 0, 0], bob: 0.22, speed: 0.8, depth: 1.5 });

    // 4 — paper octahedron with ink edges
    const oct = new THREE.Mesh(new THREE.OctahedronGeometry(0.62), mat.paper);
    oct.add(new THREE.LineSegments(new THREE.EdgesGeometry(oct.geometry), new THREE.LineBasicMaterial({ color: COLORS.ink })));
    add(oct, { x: -2.55, y: 0.2, z: 0.7, spin: [0.3, 0.45, 0.1], bob: 0.18, speed: 0.7, depth: 1.3 });

    // 5 — ink torus knot
    add(new THREE.Mesh(new THREE.TorusKnotGeometry(0.34, 0.1, Math.round(120 * seg), Math.round(14 * seg)), mat.ink),
        { x: 2.55, y: -1.5, z: 1.1, spin: [0.2, 0.35, 0], bob: 0.16, speed: 0.55, depth: 1.4 });

    // 6 — small cubes
    add(new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.34), mat.paper),
        { x: -2.2, y: 1.7, z: 0.3, spin: [0.5, 0.7, 0.2], bob: 0.2, speed: 0.9, depth: 1.2 });
    add(new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.2), mat.orange),
        { x: -0.9, y: 2.3, z: 1.2, spin: [0.8, 0.4, 0.6], bob: 0.18, speed: 1.0, depth: 1.6 });

    // 7 — thin orbit ring with a travelling bead
    const orbit = new THREE.Group();
    orbit.add(new THREE.Mesh(new THREE.TorusGeometry(3.05, 0.008, 8, 160), new THREE.MeshBasicMaterial({ color: isDark ? 0xf3efe8 : COLORS.ink, transparent: true, opacity: 0.35 })));
    const bead = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 12), mat.orange);
    orbit.add(bead);
    orbit.rotation.set(1.15, 0.25, -0.35);
    add(orbit, { x: 0.1, y: 0.15, z: -0.4, spin: [0, 0, 0.03], bob: 0, speed: 0.2, depth: 0.7 });
    const orbitRing = orbit.children[0];

    /* ---------- Particles ---------- */
    const pCount = small() ? 90 : 220;
    const pPos = new Float32Array(pCount * 3);
    const pCol = new Float32Array(pCount * 3);
    const cA = new THREE.Color(COLORS.orange), cB = new THREE.Color(isDark ? 0xf3efe8 : COLORS.ink), cC = new THREE.Color(COLORS.red);
    for (let i = 0; i < pCount; i++) {
        pPos[i * 3] = (Math.random() - 0.5) * 16;
        pPos[i * 3 + 1] = (Math.random() - 0.5) * 9;
        pPos[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
        const c = Math.random() < 0.55 ? cA : Math.random() < 0.6 ? cB : cC;
        pCol.set([c.r, c.g, c.b], i * 3);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
    const pMat = new THREE.PointsMaterial({ size: 0.045, vertexColors: true, transparent: true, opacity: 0.75, sizeAttenuation: true, depthWrite: false });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    /* ---------- Layout (maps rig to where the portrait sits) ---------- */
    const layout = { x: 3, y: 0.1, s: 1, baseY: 0.1 };
    function resize() {
        const w = container.clientWidth || 1, h = container.clientHeight || 1;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap()));
        renderer.setSize(w, h, false);
        renderer.domElement.style.width = '100%'; renderer.domElement.style.height = '100%';
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        // Centre the composition on the portrait so the 3D objects orbit it
        const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
        const halfW = halfH * camera.aspect;
        const portrait = document.querySelector('.profile-container');
        const cr = container.getBoundingClientRect();
        if (portrait) {
            const pr = portrait.getBoundingClientRect();
            const nx = ((pr.left + pr.width / 2 - cr.left) / cr.width) * 2 - 1;
            const ny = -(((pr.top + pr.height / 2 - cr.top) / cr.height) * 2 - 1);
            layout.x = nx * halfW;
            layout.baseY = ny * halfH;
            // world units per px at z=0 → scale so the wireframe (r≈2.3) is ~1.7× the portrait
            const unitsPerPx = (halfH * 2) / cr.height;
            layout.s = THREE.MathUtils.clamp((pr.width * (cr.width < 760 ? 1.3 : 1.7) * 0.5 * unitsPerPx) / 2.3, 0.35, 1.15);
        }
        rig.scale.setScalar(layout.s);
        particles.visible = true;
        if (reducedMotion || !running) renderFrame(0);
    }

    /* ---------- Pointer + scroll ---------- */
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e) => { mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2; mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2; };
    if (!reducedMotion) window.addEventListener('pointermove', onMove, { passive: true });
    let scrollP = 0;
    const onScroll = () => { scrollP = Math.min(1, Math.max(0, window.scrollY / Math.max(1, container.clientHeight))); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('load', () => resize());
    setTimeout(() => resize(), 1800);

    /* ---------- Render loop ---------- */
    const clock = new THREE.Clock();
    let running = false, visible = true, raf = 0, t = 0;

    function renderFrame(dt) {
        t += dt;
        mouse.x += (mouse.tx - mouse.x) * Math.min(1, dt * 3.2);
        mouse.y += (mouse.ty - mouse.y) * Math.min(1, dt * 3.2);

        rig.position.set(layout.x - mouse.x * 0.25, layout.baseY + scrollP * 2.2 + mouse.y * 0.12, -scrollP * 2);
        rig.rotation.y = mouse.x * 0.28;
        rig.rotation.x = mouse.y * 0.16;

        for (const o of items) {
            const u = o.userData;
            o.rotation.x += u.spin[0] * dt;
            o.rotation.y += u.spin[1] * dt;
            o.rotation.z += u.spin[2] * dt;
            o.position.x = u.base.x - mouse.x * 0.35 * u.depth;
            o.position.y = u.base.y + Math.sin(t * u.speed + u.phase) * u.bob + mouse.y * -0.18 * u.depth;
            o.position.z = u.base.z;
        }
        const a = t * 0.55;
        bead.position.set(Math.cos(a) * 3.05, Math.sin(a) * 3.05, 0);
        particles.rotation.y = t * 0.02 + mouse.x * 0.06;
        particles.position.y = scrollP * 1.2;
        particles.position.x = -mouse.x * 0.2;

        renderer.render(scene, camera);
    }

    function loop() {
        if (!running) return;
        raf = requestAnimationFrame(loop);
        renderFrame(Math.min(clock.getDelta(), 0.05));
    }
    function start() { if (reducedMotion || running || !visible || document.hidden) return; running = true; clock.getDelta(); loop(); }
    function stop() { running = false; cancelAnimationFrame(raf); }

    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; visible ? start() : stop(); }, { threshold: 0 });
    io.observe(container);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVis);

    const ro = new ResizeObserver(resize);
    ro.observe(container);
    resize();
    onScroll();
    renderFrame(0);
    if (!reducedMotion) start();

    // fade canvas in once the first frame is drawn
    renderer.domElement.style.opacity = '0';
    renderer.domElement.style.transition = 'opacity 1.4s cubic-bezier(.22,1,.36,1)';
    requestAnimationFrame(() => requestAnimationFrame(() => { renderer.domElement.style.opacity = '1'; }));

    return {
        setTheme(dark) {
            const c = dark ? 0xf3efe8 : COLORS.ink;
            wireMat.color.setHex(c);
            orbitRing.material.color.setHex(c);
            for (let i = 0; i < pCount; i++) {
                // recolour the "ink" particles only
                const r = pCol[i * 3], g = pCol[i * 3 + 1], b = pCol[i * 3 + 2];
                const isInk = Math.abs(r - g) < 0.2 && Math.abs(g - b) < 0.2;
                if (isInk) { const k = new THREE.Color(c); pCol.set([k.r, k.g, k.b], i * 3); }
            }
            pGeo.attributes.color.needsUpdate = true;
            if (!running) renderFrame(0);
        },
        dispose() {
            stop(); io.disconnect(); ro.disconnect();
            document.removeEventListener('visibilitychange', onVis);
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('scroll', onScroll);
            renderer.dispose();
            renderer.domElement.remove();
        }
    };
}
