"use client";

import { useEffect, useRef } from "react";

export default function SkyCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth);
    let h = (canvas.height = canvas.parentElement?.offsetHeight || window.innerHeight);

    function resize() {
      if (!canvas) return;
      w = canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth;
      h = canvas.height = canvas.parentElement?.offsetHeight || window.innerHeight;
    }

    window.addEventListener("resize", resize);

    // Subtle monochrome celestial stars (doubled count with Poisson-like minimum distance spacing)
    const stars = [];
    const STAR_COUNT = 180;
    const MIN_DISTANCE = 38;
    const maxAttempts = 50;

    for (let i = 0; i < STAR_COUNT; i++) {
      let x, y, tooClose;
      let attempts = 0;

      do {
        x = Math.random() * w;
        y = Math.random() * h;
        tooClose = false;

        for (let j = 0; j < stars.length; j++) {
          const dx = stars[j].x - x;
          const dy = stars[j].y - y;
          if (dx * dx + dy * dy < MIN_DISTANCE * MIN_DISTANCE) {
            tooClose = true;
            break;
          }
        }
        attempts++;
      } while (tooClose && attempts < maxAttempts);

      stars.push({
        x: x,
        y: y,
        r: Math.random() * 1.05 + 0.35,
        alpha: Math.random() * 0.6 + 0.15,
        speed: Math.random() * 0.015 + 0.005,
        dir: Math.random() < 0.5 ? 1 : -1,
      });
    }

    // Occasional subtle warm ignition ember drifting gently from bottom
    const embers = [];
    const EMBER_COUNT = 18;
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

    // Elegant, non-distracting celestial shooting stars (restored original leftward trajectory)
    const shootingStars = [];
    const MAX_SHOOTING_STARS = 1;

    function spawnShootingStar() {
      const speedX = -(Math.random() * 1.5 + 2.5); // Calm, gentle glide
      const speedY = Math.random() * 1.0 + 1.2;
      const length = Math.random() * 90 + 120; // Elegant length, balanced visibility

      shootingStars.push({
        x: Math.random() * (w * 0.6) + w * 0.35, // Start upper right / center
        y: Math.random() * (h * 0.28) + 15,
        vx: speedX,
        vy: speedY,
        length: length,
        progress: 0,
        maxLife: Math.random() * 65 + 75,
        headRadius: 1.0,
      });
    }

    const intervalId = setInterval(() => {
      if (shootingStars.length < MAX_SHOOTING_STARS && Math.random() < 0.75) {
        spawnShootingStar();
      }
    }, 7500);

    const timeoutId = setTimeout(spawnShootingStar, 2000);

    let animationFrameId;

    function loop() {
      ctx.clearRect(0, 0, w, h);

      // Draw subtle stars
      for (let s of stars) {
        s.alpha += s.speed * s.dir;
        if (s.alpha > 0.75 || s.alpha < 0.1) s.dir = -s.dir;

        ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw subtle warm embers (monochrome amber/coral, low opacity)
      for (let e of embers) {
        e.y += e.vy;
        e.x += e.vx;

        if (e.y < 0) {
          e.y = h + Math.random() * 20;
          e.x = Math.random() * w;
        }

        ctx.fillStyle = `rgba(255, 110, 80, ${e.alpha})`;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw Elegant, Non-Distracting Shooting Star (Original Leftward Trajectory)
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const star = shootingStars[i];
        star.x += star.vx;
        star.y += star.vy;
        star.progress += 1;

        const lifeRatio = star.progress / star.maxLife;
        let opacity = 0;
        if (lifeRatio < 0.25) {
          opacity = (lifeRatio / 0.25) * 0.65;
        } else if (lifeRatio < 0.65) {
          opacity = 0.65;
        } else {
          opacity = ((1.0 - lifeRatio) / 0.35) * 0.65;
        }

        const normV = Math.hypot(star.vx, star.vy);
        const dirX = star.vx / normV;
        const dirY = star.vy / normV;

        const tailX = star.x - dirX * star.length;
        const tailY = star.y - dirY * star.length;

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

        // Subtle soft head
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity * 0.9})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.headRadius, 0, Math.PI * 2);
        ctx.fill();

        if (star.progress >= star.maxLife || star.x < -100 || star.y > h + 100) {
          shootingStars.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(loop);
    }

    loop();

    return () => {
      window.removeEventListener("resize", resize);
      clearInterval(intervalId);
      clearTimeout(timeoutId);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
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
