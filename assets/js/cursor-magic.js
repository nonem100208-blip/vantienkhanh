/* Bespoke Subtle Champagne-Gold & Platinum Cursor Glint by Văn Tiến Khánh */
(function () {
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth < 768;
    if (isMobile) return;
    if (document.getElementById("cursor-canvas")) return;

    const canvas = document.createElement("canvas");
    canvas.id = "cursor-canvas";
    canvas.style.cssText = "position:fixed;top:0;left:0;width:100vw;height:100vh;pointer-events:none;z-index:999999;";
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    let points = [];
    let glints = [];
    const maxPoints = 11;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    let lastMouse = { x: -100, y: -100 };

    // Luxury warm champagne, pale gold & platinum palette (zero neon purple)
    const darkPalette = [
        "rgba(226, 192, 132,", // Champagne Gold
        "rgba(245, 232, 204,", // Pale Silk Gold
        "rgba(228, 228, 231,"  // Brushed Platinum
    ];
    const lightPalette = [
        "rgba(168, 126, 62,",  // Warm Bronze
        "rgba(120, 92, 48,",   // Espresso Gold
        "rgba(82, 82, 91,"     // Graphite
    ];

    function getPalette() {
        return document.documentElement.getAttribute("data-theme") === "light" ? lightPalette : darkPalette;
    }

    function spawnGlint(x, y) {
        const pal = getPalette();
        glints.push({
            x: x + (Math.random() - 0.5) * 6,
            y: y + (Math.random() - 0.5) * 6,
            vx: (Math.random() - 0.5) * 0.9,
            vy: (Math.random() - 0.5) * 0.9 + 0.35,
            size: Math.random() * 3.2 + 2.2,
            alpha: 0.78,
            decay: Math.random() * 0.028 + 0.022,
            color: pal[Math.floor(Math.random() * pal.length)],
            rotation: Math.random() * Math.PI,
            rotationSpeed: (Math.random() - 0.5) * 0.04
        });
    }

    window.addEventListener("mousemove", (e) => {
        const dist = Math.hypot(e.clientX - lastMouse.x, e.clientY - lastMouse.y);
        if (dist > 6) {
            points.push({ x: e.clientX, y: e.clientY });
            if (points.length > maxPoints) points.shift();
            if (Math.random() < 0.25) spawnGlint(e.clientX, e.clientY);
            lastMouse = { x: e.clientX, y: e.clientY };
        }
    }, { passive: true });

    function drawFourPointGlint(cx, cy, outerR, innerR, colorPrefix, alpha, rot) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rot);
        ctx.beginPath();
        for (let i = 0; i < 4; i++) {
            const angle = (i * Math.PI) / 2;
            ctx.lineTo(Math.cos(angle) * outerR, Math.sin(angle) * outerR);
            const mid = angle + Math.PI / 4;
            ctx.lineTo(Math.cos(mid) * innerR, Math.sin(mid) * innerR);
        }
        ctx.closePath();
        ctx.fillStyle = colorPrefix + alpha + ")";
        ctx.fill();
        ctx.restore();
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const isLight = document.documentElement.getAttribute("data-theme") === "light";

        if (points.length > 1) {
            for (let i = 1; i < points.length; i++) {
                ctx.beginPath();
                ctx.moveTo(points[i - 1].x, points[i - 1].y);
                ctx.lineTo(points[i].x, points[i].y);
                const ratio = i / points.length;
                ctx.lineWidth = ratio * 1.8;
                ctx.lineCap = "round";
                ctx.strokeStyle = isLight
                    ? `rgba(161, 120, 58, ${ratio * 0.28})`
                    : `rgba(226, 192, 132, ${ratio * 0.34})`;
                ctx.stroke();
            }
            if (Math.random() < 0.32) points.shift();
        }

        for (let i = glints.length - 1; i >= 0; i--) {
            const g = glints[i];
            g.x += g.vx;
            g.y += g.vy;
            g.alpha -= g.decay;
            g.rotation += g.rotationSpeed;
            if (g.alpha <= 0) {
                glints.splice(i, 1);
                continue;
            }
            drawFourPointGlint(g.x, g.y, g.size, g.size * 0.26, g.color, g.alpha, g.rotation);
        }

        requestAnimationFrame(animate);
    }

    animate();
})();
