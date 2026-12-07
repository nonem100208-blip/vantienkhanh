/* ==========================================================================
   VTK PRO INTERACTIVE CURSOR ENGINE (v11.0)
   Spring-Physics Magnetic Champagne Ring + Soft Ambient Halo + Click Shockwave
   (Zero neon colors · Zero pointer lag · Auto-disabled on touch screens)
   ========================================================================== */
(function () {
    const isCoarse = (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) ||
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
        window.innerWidth < 768;
    if (isCoarse) return;
    if (document.getElementById("vtk-pro-cursor-canvas")) return;

    const canvas = document.createElement("canvas");
    canvas.id = "vtk-pro-cursor-canvas";
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:999999;";
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let vw = window.innerWidth;
    let vh = window.innerHeight;

    function resize() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        vw = window.innerWidth;
        vh = window.innerHeight;
        canvas.width = Math.floor(vw * dpr);
        canvas.height = Math.floor(vh * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    window.addEventListener("resize", resize, { passive: true });
    resize();

    const INTERACTIVE_SEL = "a, button, [role='button'], input, textarea, select, .pass-chip, .copy-btn, .qr-inline-btn, .vinyl-dock, .crypto-addr-box";

    let targetX = -200, targetY = -200;
    let ringX = -200, ringY = -200;
    let haloX = -200, haloY = -200;
    let ringRadius = 15;
    let targetRadius = 15;
    let isHoveringInteractive = false;
    let isPressed = false;
    let visible = false;
    let spinAngle = 0;

    const ripples = [];
    const sparks = [];

    window.addEventListener("mousemove", (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        if (!visible) {
            ringX = haloX = targetX;
            ringY = haloY = targetY;
            visible = true;
        }
        const hit = e.target && e.target.closest ? e.target.closest(INTERACTIVE_SEL) : null;
        isHoveringInteractive = !!hit;
    }, { passive: true });

    window.addEventListener("mousedown", (e) => {
        isPressed = true;
        if (!visible) return;
        const isLight = document.documentElement.getAttribute("data-theme") === "light";
        const baseRgb = isLight ? "154, 112, 50" : "232, 196, 132";

        ripples.push({
            x: e.clientX,
            y: e.clientY,
            r: 8,
            maxR: isHoveringInteractive ? 46 : 36,
            alpha: 0.72,
            rgb: baseRgb
        });

        for (let i = 0; i < 7; i++) {
            const ang = (Math.PI * 2 * i) / 7 + (Math.random() - 0.5) * 0.35;
            const spd = 1.4 + Math.random() * 1.9;
            sparks.push({
                x: e.clientX,
                y: e.clientY,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd,
                len: 4 + Math.random() * 4,
                alpha: 0.85,
                rgb: baseRgb
            });
        }
    }, { passive: true });

    window.addEventListener("mouseup", () => {
        isPressed = false;
    }, { passive: true });

    document.addEventListener("mouseleave", () => {
        visible = false;
    });

    function tick() {
        requestAnimationFrame(tick);
        if (document.hidden) return;

        ctx.clearRect(0, 0, vw, vh);
        const isLight = document.documentElement.getAttribute("data-theme") === "light";
        const goldRgb = isLight ? "154, 112, 50" : "228, 194, 134";
        const hiRgb = isLight ? "120, 84, 32" : "255, 245, 220";

        if (visible) {
            // Smooth spring-like interpolation
            ringX += (targetX - ringX) * 0.22;
            ringY += (targetY - ringY) * 0.22;
            haloX += (targetX - haloX) * 0.10;
            haloY += (targetY - haloY) * 0.10;

            targetRadius = isPressed ? 11 : (isHoveringInteractive ? 24 : 15);
            ringRadius += (targetRadius - ringRadius) * 0.2;
            spinAngle += isHoveringInteractive ? 0.032 : 0.012;

            // 1. Soft Ambient Illumination Halo
            const haloGrad = ctx.createRadialGradient(haloX, haloY, 0, haloX, haloY, 135);
            haloGrad.addColorStop(0, `rgba(${goldRgb}, ${isLight ? 0.055 : 0.075})`);
            haloGrad.addColorStop(0.5, `rgba(${goldRgb}, ${isLight ? 0.02 : 0.028})`);
            haloGrad.addColorStop(1, `rgba(${goldRgb}, 0)`);
            ctx.fillStyle = haloGrad;
            ctx.beginPath();
            ctx.arc(haloX, haloY, 135, 0, Math.PI * 2);
            ctx.fill();

            // 2. Precision Brushed-Gold Outer Ring
            ctx.save();
            ctx.translate(ringX, ringY);

            if (isHoveringInteractive) {
                // Subtle warm glass fill when magnetized over interactive element
                ctx.fillStyle = `rgba(${goldRgb}, ${isLight ? 0.07 : 0.09})`;
                ctx.beginPath();
                ctx.arc(0, 0, ringRadius, 0, Math.PI * 2);
                ctx.fill();

                // Rotating dual-arc precision reticle accent
                ctx.rotate(spinAngle);
                ctx.strokeStyle = `rgba(${hiRgb}, 0.72)`;
                ctx.lineWidth = 1.35;
                ctx.beginPath();
                ctx.arc(0, 0, ringRadius, -0.45, 0.45);
                ctx.stroke();
                ctx.beginPath();
                ctx.arc(0, 0, ringRadius, Math.PI - 0.45, Math.PI + 0.45);
                ctx.stroke();
            }

            ctx.strokeStyle = `rgba(${goldRgb}, ${isHoveringInteractive ? 0.55 : 0.38})`;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.arc(0, 0, ringRadius, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
        }

        // 3. Expanding Click Shockwave Ripples
        for (let i = ripples.length - 1; i >= 0; i--) {
            const rp = ripples[i];
            rp.r += (rp.maxR - rp.r) * 0.18 + 0.6;
            rp.alpha *= 0.88;
            if (rp.alpha < 0.02) {
                ripples.splice(i, 1);
                continue;
            }
            ctx.strokeStyle = `rgba(${rp.rgb}, ${rp.alpha.toFixed(3)})`;
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
            ctx.stroke();
        }

        // 4. Micro-Precision Radial Click Sparks
        for (let i = sparks.length - 1; i >= 0; i--) {
            const sp = sparks[i];
            sp.x += sp.vx;
            sp.y += sp.vy;
            sp.vx *= 0.9;
            sp.vy *= 0.9;
            sp.alpha *= 0.86;
            if (sp.alpha < 0.03) {
                sparks.splice(i, 1);
                continue;
            }
            const ang = Math.atan2(sp.vy, sp.vx);
            ctx.strokeStyle = `rgba(${sp.rgb}, ${sp.alpha.toFixed(3)})`;
            ctx.lineWidth = 1.25;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(sp.x, sp.y);
            ctx.lineTo(sp.x - Math.cos(ang) * sp.len, sp.y - Math.sin(ang) * sp.len);
            ctx.stroke();
        }
    }

    requestAnimationFrame(tick);
})();
