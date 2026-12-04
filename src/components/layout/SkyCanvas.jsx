"use client";

import { memo, useEffect, useRef } from "react";

function SkyCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let dpr = 1;

    const measure = () => {
      const parent = canvas.parentElement;
      const nextW = parent?.offsetWidth || window.innerWidth;
      const nextH = parent?.offsetHeight || window.innerHeight;
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      return { nextW, nextH, nextDpr };
    };

    const initSize = measure();
    w = initSize.nextW;
    h = initSize.nextH;
    dpr = initSize.nextDpr;
    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // O(N) jittered grid star distribution (avoids O(N^2) rejection loop)
    const targetStars = w < 640 ? 96 : 180;
    const aspect = Math.max(0.5, w / Math.max(h, 1));
    const cols = Math.max(6, Math.round(Math.sqrt(targetStars * aspect)));
    const rows = Math.max(4, Math.ceil(targetStars / cols));
    const cellW = w / cols;
    const cellH = h / rows;

    const stars = [];
    for (let row = 0; row < rows && stars.length < targetStars; row++) {
      for (let col = 0; col < cols && stars.length < targetStars; col++) {
        const x = (col + 0.15 + Math.random() * 0.7) * cellW;
        const y = (row + 0.15 + Math.random() * 0.7) * cellH;
        stars.push({
          x,
          y,
          r: Math.random() * 1.05 + 0.35,
          alpha: Math.random() * 0.6 + 0.15,
          speed: Math.random() * 0.015 + 0.005,
          dir: Math.random() < 0.5 ? 1 : -1,
        });
      }
    }

    const EMBER_COUNT = w < 640 ? 12 : 18;
    const embers = [];
    for (let i = 0; i < EMBER_COUNT; i++) {
      embers.push({
        x: Math.random() * w,
        y: Math.random() * h + h * 0.4,
        r: Math.random() * 1.4 + 0.6,
        alpha: Math.random() * 0.35 + 0.1,
        vy: -(Math.random() * 0.45 + 0.2),
        vx: (Math.random() - 0.5) * 0.25,
      });
    }

    const shootingStars = [];
    const MAX_SHOOTING_STARS = 1;

    function spawnShootingStar() {
      const speedX = -(Math.random() * 1.5 + 2.5);
      const speedY = Math.random() * 1.0 + 1.2;
      const normV = Math.hypot(speedX, speedY);
      shootingStars.push({
        x: Math.random() * (w * 0.6) + w * 0.35,
        y: Math.random() * (h * 0.28) + 15,
        vx: speedX,
        vy: speedY,
        dirX: speedX / normV,
        dirY: speedY / normV,
        length: Math.random() * 90 + 120,
        progress: 0,
        maxLife: Math.random() * 65 + 75,
        headRadius: 1.0,
      });
    }

    function drawStaticFrame() {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#ffffff";
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        ctx.globalAlpha = s.alpha;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "#ff6e50";
      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        ctx.globalAlpha = e.alpha;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    let resizeRaf = 0;
    const handleResize = () => {
      if (resizeRaf) return;
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        const { nextW, nextH, nextDpr } = measure();
        if (nextW === w && nextH === h && nextDpr === dpr) return;
        const scaleX = w > 0 ? nextW / w : 1;
        const scaleY = h > 0 ? nextH / h : 1;
        for (let i = 0; i < stars.length; i++) {
          stars[i].x *= scaleX;
          stars[i].y *= scaleY;
        }
        for (let i = 0; i < embers.length; i++) {
          embers[i].x *= scaleX;
          embers[i].y *= scaleY;
        }
        w = nextW;
        h = nextH;
        dpr = nextDpr;
        canvas.width = Math.max(1, Math.round(w * dpr));
        canvas.height = Math.max(1, Math.round(h * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (prefersReducedMotion) drawStaticFrame();
      });
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(handleResize) : null;
    if (resizeObserver && canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    } else {
      window.addEventListener("resize", handleResize, { passive: true });
    }

    if (prefersReducedMotion) {
      drawStaticFrame();
      return () => {
        if (resizeRaf) cancelAnimationFrame(resizeRaf);
        if (resizeObserver) resizeObserver.disconnect();
        else window.removeEventListener("resize", handleResize);
      };
    }

    let isInView = true;
    let isTabVisible = !document.hidden;
    let animationFrameId = 0;
    let lastTime = 0;

    function loop(now) {
      if (!isInView || !isTabVisible) {
        animationFrameId = 0;
        lastTime = 0;
        return;
      }

      const dt = lastTime ? Math.min(now - lastTime, 50) : 16.6667;
      lastTime = now;
      const step = dt / 16.6667;

      ctx.clearRect(0, 0, w, h);

      ctx.fillStyle = "#ffffff";
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.alpha += s.speed * s.dir * step;
        if (s.alpha > 0.75) {
          s.alpha = 0.75;
          s.dir = -1;
        } else if (s.alpha < 0.1) {
          s.alpha = 0.1;
          s.dir = 1;
        }
        ctx.globalAlpha = s.alpha;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = "#ff6e50";
      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        e.y += e.vy * step;
        e.x += e.vx * step;

        if (e.y < 0) {
          e.y = h + Math.random() * 20;
          e.x = Math.random() * w;
        }

        ctx.globalAlpha = e.alpha;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const star = shootingStars[i];
        star.x += star.vx * step;
        star.y += star.vy * step;
        star.progress += step;

        const lifeRatio = star.progress / star.maxLife;
        let opacity = 0;
        if (lifeRatio < 0.25) {
          opacity = (lifeRatio / 0.25) * 0.65;
        } else if (lifeRatio < 0.65) {
          opacity = 0.65;
        } else {
          opacity = Math.max(0, ((1.0 - lifeRatio) / 0.35) * 0.65);
        }

        const tailX = star.x - star.dirX * star.length;
        const tailY = star.y - star.dirY * star.length;

        const grad = ctx.createLinearGradient(star.x, star.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 255, 255, ${opacity})`);
        grad.addColorStop(0.2, `rgba(255, 255, 255, ${opacity * 0.6})`);
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.2;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(star.x, star.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        ctx.fillStyle = "#ffffff";
        ctx.globalAlpha = opacity * 0.9;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.headRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        if (star.progress >= star.maxLife || star.x < -100 || star.y > h + 100) {
          shootingStars.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(loop);
    }

    const startLoop = () => {
      if (!animationFrameId && isInView && isTabVisible) {
        lastTime = 0;
        animationFrameId = requestAnimationFrame(loop);
      }
    };

    const stopLoop = () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
    };

    const intersectionObserver =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              isInView = entry.isIntersecting;
              if (isInView) startLoop();
              else stopLoop();
            },
            { threshold: 0 }
          )
        : null;
    if (intersectionObserver) intersectionObserver.observe(canvas);

    const handleVisibility = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) startLoop();
      else stopLoop();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    const intervalId = setInterval(() => {
      if (isInView && isTabVisible && shootingStars.length < MAX_SHOOTING_STARS && Math.random() < 0.75) {
        spawnShootingStar();
      }
    }, 7500);

    const timeoutId = setTimeout(() => {
      if (isInView && isTabVisible) spawnShootingStar();
    }, 2000);

    startLoop();

    return () => {
      stopLoop();
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      if (resizeObserver) resizeObserver.disconnect();
      else window.removeEventListener("resize", handleResize);
      if (intersectionObserver) intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      clearInterval(intervalId);
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 1,
      }}
    />
  );
}

export default memo(SkyCanvas);
