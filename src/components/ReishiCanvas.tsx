import { useEffect, useRef } from 'react';
import { playPulseTapSound } from '../utils/bankaiAudio';

interface ReishiCanvasProps {
  bankaiMode: boolean;
}

interface ReishiParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseSpeed: number;
  size: number;
  alpha: number;
  phase: number;
  pulseSpeed: number;
  hueType: 'primary' | 'secondary' | 'accent';
  isTrail?: boolean;
  life?: number;
  maxLife?: number;
}

interface RippleWave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

export function ReishiCanvas({ bankaiMode }: ReishiCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const bankaiRef = useRef<boolean>(bankaiMode);

  useEffect(() => {
    bankaiRef.current = bankaiMode;
  }, [bankaiMode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrameId = 0;

    const pointer = {
      x: width * 0.5,
      y: height * 0.5,
      prevX: width * 0.5,
      prevY: height * 0.5,
      vx: 0,
      vy: 0,
      active: false,
    };

    const particles: ReishiParticle[] = [];
    const trailParticles: ReishiParticle[] = [];
    const ripples: RippleWave[] = [];

    const pickHueType = (): ReishiParticle['hueType'] => {
      const r = Math.random();
      if (r < 0.62) return 'primary';
      if (r < 0.88) return 'secondary';
      return 'accent';
    };

    const createAmbientParticle = (randomY = true): ReishiParticle => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + Math.random() * 60,
      vx: (Math.random() - 0.5) * 0.45,
      vy: -(0.28 + Math.random() * 0.65),
      baseSpeed: 0.25 + Math.random() * 0.55,
      size: 1.1 + Math.random() * 2.7,
      alpha: 0.22 + Math.random() * 0.52,
      phase: Math.random() * Math.PI * 2,
      pulseSpeed: 0.015 + Math.random() * 0.03,
      hueType: pickHueType(),
    });

    const syncSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = prefersReducedMotion
        ? 30
        : Math.max(48, Math.min(110, Math.floor((width * height) / 14500)));

      while (particles.length < targetCount) {
        particles.push(createAmbientParticle(true));
      }
      if (particles.length > targetCount) {
        particles.length = targetCount;
      }
    };

    const spawnTrail = (x: number, y: number, vx: number, vy: number) => {
      if (prefersReducedMotion || trailParticles.length > 90) return;
      const count = Math.min(3, Math.ceil(Math.hypot(vx, vy) / 14));
      for (let i = 0; i < count; i += 1) {
        const life = 26 + Math.random() * 24;
        trailParticles.push({
          x: x + (Math.random() - 0.5) * 14,
          y: y + (Math.random() - 0.5) * 14,
          vx: -vx * 0.04 + (Math.random() - 0.5) * 0.9,
          vy: -vy * 0.04 - 0.35 - Math.random() * 0.7,
          baseSpeed: 0.4,
          size: 1.2 + Math.random() * 2.4,
          alpha: 0.72,
          phase: Math.random() * Math.PI * 2,
          pulseSpeed: 0.05,
          hueType: pickHueType(),
          isTrail: true,
          life,
          maxLife: life,
        });
      }
    };

    const getPalette = (isBankai: boolean) => {
      if (isBankai) {
        return {
          primary: '255, 34, 62', // intense crimson
          secondary: '255, 112, 128', // ember pink-red
          accent: '165, 10, 32', // dark Hollow blood
          link: '255, 42, 68',
          aura: '217, 24, 45',
        };
      }
      return {
        primary: '101, 199, 255', // Reishi blue
        secondary: '185, 239, 255', // icy cyan
        accent: '142, 124, 255', // subtle violet
        link: '101, 199, 255',
        aura: '101, 199, 255',
      };
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.prevX = pointer.active ? pointer.x : e.clientX;
      pointer.prevY = pointer.active ? pointer.y : e.clientY;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.vx = pointer.x - pointer.prevX;
      pointer.vy = pointer.y - pointer.prevY;
      pointer.active = true;

      if (Math.hypot(pointer.vx, pointer.vy) > 4) {
        spawnTrail(pointer.x, pointer.y, pointer.vx, pointer.vy);
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.closest('button, a, [role="button"]')) return;

      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        maxRadius: bankaiRef.current ? 240 : 170,
        alpha: bankaiRef.current ? 0.42 : 0.25,
      });

      if (!prefersReducedMotion) {
        for (let i = 0; i < (bankaiRef.current ? 14 : 9); i += 1) {
          const angle = (Math.PI * 2 * i) / (bankaiRef.current ? 14 : 9) + Math.random() * 0.35;
          const speed = 1.4 + Math.random() * (bankaiRef.current ? 3.2 : 2.1);
          const life = 34 + Math.random() * 20;
          trailParticles.push({
            x: e.clientX,
            y: e.clientY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            baseSpeed: speed,
            size: 1.5 + Math.random() * 2.2,
            alpha: 0.85,
            phase: Math.random() * Math.PI * 2,
            pulseSpeed: 0.06,
            hueType: i % 2 === 0 ? 'primary' : 'secondary',
            isTrail: true,
            life,
            maxLife: life,
          });
        }
      }

      playPulseTapSound(bankaiRef.current);
    };

    const drawParticle = (
      p: ReishiParticle,
      rgb: string,
      opacity: number,
      isBankai: boolean
    ) => {
      const glowRadius = p.size * (isBankai ? 4.4 : 3.6);
      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowRadius);
      grad.addColorStop(0, `rgba(255, 255, 255, ${Math.min(1, opacity * 0.9)})`);
      grad.addColorStop(0.28, `rgba(${rgb}, ${opacity * 0.78})`);
      grad.addColorStop(1, `rgba(${rgb}, 0)`);

      ctx.beginPath();
      ctx.fillStyle = grad;
      ctx.arc(p.x, p.y, glowRadius, 0, Math.PI * 2);
      ctx.fill();

      // Tiny crisp spiritual core diamond/dot
      if (p.size > 1.9) {
        ctx.beginPath();
        ctx.fillStyle = isBankai
          ? `rgba(255, 225, 228, ${opacity * 0.95})`
          : `rgba(235, 250, 255, ${opacity * 0.95})`;
        ctx.arc(p.x, p.y, p.size * 0.45, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const render = () => {
      const isBankai = bankaiRef.current;
      const palette = getPalette(isBankai);
      const speedMultiplier = prefersReducedMotion ? 0.25 : isBankai ? 1.55 : 1;

      ctx.clearRect(0, 0, width, height);

      // Subtle ambient cursor aura
      if (pointer.active) {
        const auraRadius = isBankai ? 220 : 185;
        const aura = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          auraRadius
        );
        aura.addColorStop(0, `rgba(${palette.aura}, ${isBankai ? 0.14 : 0.08})`);
        aura.addColorStop(0.55, `rgba(${palette.aura}, ${isBankai ? 0.045 : 0.02})`);
        aura.addColorStop(1, `rgba(${palette.aura}, 0)`);
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, auraRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Click spiritual pressure ripples
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const wave = ripples[i];
        wave.radius += isBankai ? 6.2 : 4.2;
        wave.alpha *= 0.945;

        if (wave.radius >= wave.maxRadius || wave.alpha < 0.01) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.strokeStyle = `rgba(${palette.link}, ${wave.alpha})`;
        ctx.lineWidth = isBankai ? 1.8 : 1.2;
        ctx.arc(wave.x, wave.y, wave.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Decay pointer velocity
      pointer.vx *= 0.9;
      pointer.vy *= 0.9;

      // Update & draw ambient Reishi particles
      const interactRadius = isBankai ? 185 : 155;
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.phase += p.pulseSpeed * speedMultiplier;

        // Ambient floating drift + gentle sine wave
        const driftX = Math.sin(p.phase) * 0.25;
        p.x += (p.vx + driftX) * speedMultiplier;
        p.y += p.vy * speedMultiplier;

        // Mouse swirl & repulsion force
        if (pointer.active && !prefersReducedMotion) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (dist < interactRadius && dist > 0.01) {
            const force = (1 - dist / interactRadius) * (isBankai ? 0.55 : 0.34);
            const nx = dx / dist;
            const ny = dy / dist;
            // Radial push + subtle tangential swirl
            p.vx += (nx * 1.1 - ny * 0.38) * force + pointer.vx * force * 0.03;
            p.vy += (ny * 1.1 + nx * 0.38) * force + pointer.vy * force * 0.03;
          }
        }

        // Gentle damping back toward natural upward drift
        p.vx *= 0.97;
        p.vy += (-p.baseSpeed - p.vy) * 0.02;

        // Wrap edges seamlessly
        if (p.y < -30) {
          p.y = height + 24;
          p.x = Math.random() * width;
          p.vx = (Math.random() - 0.5) * 0.45;
        }
        if (p.x < -30) p.x = width + 24;
        if (p.x > width + 30) p.x = -24;

        // Connect nearby particles to cursor with delicate spiritual tether lines
        if (pointer.active) {
          const dMouse = Math.hypot(p.x - pointer.x, p.y - pointer.y);
          const tetherMax = isBankai ? 150 : 125;
          if (dMouse < tetherMax) {
            const lineAlpha = (1 - dMouse / tetherMax) * (isBankai ? 0.32 : 0.18);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${palette.link}, ${lineAlpha})`;
            ctx.lineWidth = isBankai ? 0.85 : 0.65;
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
          }
        }

        const flicker = 0.72 + Math.sin(p.phase * 1.7) * 0.28;
        const rgb =
          p.hueType === 'primary'
            ? palette.primary
            : p.hueType === 'secondary'
              ? palette.secondary
              : palette.accent;
        drawParticle(p, rgb, p.alpha * flicker, isBankai);
      }

      // Faint constellation threads between close ambient particles
      const pairDist = isBankai ? 112 : 96;
      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j += 1) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          if (Math.abs(dx) > pairDist || Math.abs(dy) > pairDist) continue;
          const dist = Math.hypot(dx, dy);
          if (dist < pairDist) {
            const alpha = (1 - dist / pairDist) * (isBankai ? 0.14 : 0.085);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${palette.link}, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Update & draw interactive trail & click-burst sparks
      for (let i = trailParticles.length - 1; i >= 0; i -= 1) {
        const t = trailParticles[i];
        t.life = (t.life ?? 0) - 1;
        if (t.life <= 0) {
          trailParticles.splice(i, 1);
          continue;
        }
        t.x += t.vx;
        t.y += t.vy;
        t.vx *= 0.96;
        t.vy *= 0.96;
        const ratio = t.life / (t.maxLife ?? 1);
        const rgb = t.hueType === 'primary' ? palette.primary : palette.secondary;
        drawParticle(t, rgb, t.alpha * ratio, isBankai);
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    syncSize();
    window.addEventListener('resize', syncSize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', syncSize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[-1] block h-full w-full"
    />
  );
}
