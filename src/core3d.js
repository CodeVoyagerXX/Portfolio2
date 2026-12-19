/**
 * SYSTEM_CORE loader — tiny entry that waits for the page to be idle,
 * then lazy-loads three.js + the scene (dist/core-scene.js) so the 3D
 * object never slows down first paint.
 */
function hasWebGL() {
    try {
        const c = document.createElement('canvas');
        return !!(c.getContext('webgl2') || c.getContext('webgl'));
    } catch {
        return false;
    }
}

function boot() {
    const host = document.getElementById('hero-core');
    if (!host || !hasWebGL()) return;
    const start = () => import('./core-scene.js').then((m) => m.initCore(host));
    if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 1500 });
    else setTimeout(start, 300);
}

if (document.readyState === 'complete') boot();
else window.addEventListener('load', boot, { once: true });
