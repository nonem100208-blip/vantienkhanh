/* ==========================================================================
   VTK QUIET PRECISION POINTER LAYER (tasteskill 2.5.1 — Anti-Slop Edition)
   Replaces noisy cursor trails/sparkles with a calm, barely-there ambient
   champagne surface light on fine pointers only. Zero lag, zero clutter.
   ========================================================================== */
(function () {
    const isFinePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!isFinePointer || window.innerWidth < 900) return;

    const existing = document.getElementById("vtk-pro-cursor-canvas") || document.getElementById("cursor-canvas");
    if (existing) existing.remove();

    // Update CSS custom properties on root for subtle ambient light response
    let rafId = 0;
    let mx = window.innerWidth * 0.5;
    let my = window.innerHeight * 0.35;

    window.addEventListener("mousemove", function (e) {
        mx = e.clientX;
        my = e.clientY;
        if (!rafId) {
            rafId = requestAnimationFrame(function () {
                rafId = 0;
                document.documentElement.style.setProperty("--cursor-x", mx + "px");
                document.documentElement.style.setProperty("--cursor-y", my + "px");
            });
        }
    }, { passive: true });
})();
