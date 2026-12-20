import React, { useEffect, useRef } from 'react';

interface LabObject {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  type: 'benzene' | 'glucose' | 'dna' | 'droplet' | 'cuvette' | 'formula' | 'crosshair' | 'node';
  opacity: number;
  rotation: number;
  rotSpeed: number;
  label?: string;
  phase: number;
}

export const MolecularBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let isVisible = true;
    let isIntersecting = true;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobileOrCoarse =
      typeof window !== 'undefined' &&
      (window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768);

    const dpr = isMobileOrCoarse ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const syncCanvasSize = () => {
      if (!canvas) return;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    syncCanvasSize();

    let mouseX = -1000;
    let mouseY = -1000;
    let resizeTimer: ReturnType<typeof setTimeout> | null = null;

    const handleResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        syncCanvasSize();
        if (prefersReducedMotion || isMobileOrCoarse) {
          drawFrame(false);
        }
      }, 150);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };

    window.addEventListener('resize', handleResize, { passive: true });
    if (!isMobileOrCoarse && !prefersReducedMotion) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      window.addEventListener('mouseleave', handleMouseLeave);
    }

    const formulas = [
      'C₆H₁₂O₆',
      'C₄H₇N₃O',
      'pH = 7.40',
      'A = ε·c·l',
      'eGFR = 142·min',
      'HCO₃⁻ / H₂CO₃',
      'λ = 340 nm',
      'CK-MB / Troponin',
      'HbA1c = 5.7%',
      'TSH (mIU/L)',
      'ΔAbs / min',
      'Na⁺ / K⁺ / Cl⁻',
    ];

    // Build balanced set of biochemistry objects (lighter count on mobile static background)
    const objects: LabObject[] = [];
    const baseCount = isMobileOrCoarse
      ? 14
      : Math.min(36, Math.floor(Math.min(width, 1600) / 42));

    const types: LabObject['type'][] = [
      'benzene',
      'glucose',
      'dna',
      'droplet',
      'cuvette',
      'formula',
      'crosshair',
      'node',
    ];

    for (let i = 0; i < baseCount; i++) {
      const type = types[i % types.length];
      const formulaText = formulas[i % formulas.length];

      objects.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        size:
          type === 'benzene'
            ? 16 + Math.random() * 6
            : type === 'glucose'
            ? 18 + Math.random() * 8
            : type === 'cuvette'
            ? 18 + Math.random() * 6
            : type === 'dna'
            ? 22 + Math.random() * 10
            : type === 'formula'
            ? 12
            : 3 + Math.random() * 3,
        type,
        opacity: Math.random() * 0.35 + 0.12,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.008,
        label: formulaText,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // 1. Draw Benzene Ring with Alternating Double Bonds & Delocalized Circle
    const drawBenzene = (x: number, y: number, r: number, angle: number, opacity: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);

      // Outer hexagon
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const px = r * Math.cos(a);
        const py = r * Math.sin(a);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = `rgba(6, 182, 212, ${opacity * 0.75})`;
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // Alternating inner double bonds
      for (let i = 0; i < 6; i += 2) {
        const a1 = (i * Math.PI) / 3;
        const a2 = ((i + 1) * Math.PI) / 3;
        const innerRatio = 0.76;
        ctx.beginPath();
        ctx.moveTo(r * innerRatio * Math.cos(a1 + 0.1), r * innerRatio * Math.sin(a1 + 0.1));
        ctx.lineTo(r * innerRatio * Math.cos(a2 - 0.1), r * innerRatio * Math.sin(a2 - 0.1));
        ctx.strokeStyle = `rgba(14, 165, 233, ${opacity * 0.65})`;
        ctx.lineWidth = 1.0;
        ctx.stroke();
      }

      // Delocalization center circle
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.45, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(20, 184, 166, ${opacity * 0.35})`;
      ctx.setLineDash([2, 2]);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.restore();
    };

    // 2. Draw Glucose Chair / Pyranose Ring
    const drawGlucose = (x: number, y: number, r: number, angle: number, opacity: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);

      // Chair conformer outline
      ctx.beginPath();
      ctx.moveTo(-r, -r * 0.3);
      ctx.lineTo(-r * 0.5, -r * 0.7);
      ctx.lineTo(r * 0.4, -r * 0.7);
      ctx.lineTo(r, -r * 0.2);
      ctx.lineTo(r * 0.6, r * 0.6);
      ctx.lineTo(-r * 0.5, r * 0.6);
      ctx.closePath();
      ctx.strokeStyle = `rgba(59, 130, 246, ${opacity * 0.65})`;
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // Ring Oxygen "O" atom
      ctx.fillStyle = `rgba(239, 68, 68, ${opacity * 0.8})`;
      ctx.beginPath();
      ctx.arc(r * 0.4, -r * 0.7, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Axial -OH bonds
      const ohPositions = [
        { px: -r * 0.5, py: r * 0.6, dy: 5 },
        { px: r * 0.6, py: r * 0.6, dy: 5 },
        { px: -r, py: -r * 0.3, dy: -5 },
      ];
      ohPositions.forEach((pos) => {
        ctx.beginPath();
        ctx.moveTo(pos.px, pos.py);
        ctx.lineTo(pos.px, pos.py + pos.dy);
        ctx.strokeStyle = `rgba(20, 184, 166, ${opacity * 0.55})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      ctx.restore();
    };

    // 3. Draw Optical Spectrophotometer Cuvette
    const drawCuvette = (x: number, y: number, size: number, angle: number, opacity: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);

      // Quartz body
      ctx.strokeStyle = `rgba(6, 182, 212, ${opacity * 0.8})`;
      ctx.lineWidth = 1.2;
      ctx.strokeRect(-size * 0.4, -size * 0.8, size * 0.8, size * 1.6);

      // Liquid level (amber or cyan enzyme liquid)
      ctx.fillStyle = `rgba(6, 182, 212, ${opacity * 0.25})`;
      ctx.fillRect(-size * 0.35, -size * 0.2, size * 0.7, size * 0.95);

      // Light beam passing through (absorbance arrow)
      ctx.beginPath();
      ctx.moveTo(-size * 1.2, 0);
      ctx.lineTo(size * 1.2, 0);
      ctx.strokeStyle = `rgba(245, 158, 11, ${opacity * 0.7})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Optical refraction dot
      ctx.fillStyle = `rgba(245, 158, 11, ${opacity * 0.9})`;
      ctx.beginPath();
      ctx.arc(0, 0, 2.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    // 4. Draw DNA Double Helix Strand segment
    const drawDNA = (x: number, y: number, length: number, phase: number, opacity: number) => {
      ctx.save();
      ctx.translate(x, y);

      const rungs = 7;
      const rungSpacing = length / rungs;

      for (let i = 0; i < rungs; i++) {
        const py = -length / 2 + i * rungSpacing;
        const offset = Math.sin(phase + (i * Math.PI) / 3) * 11;

        // Base pair bond
        ctx.beginPath();
        ctx.moveTo(-offset, py);
        ctx.lineTo(offset, py);
        ctx.strokeStyle = `rgba(16, 185, 129, ${opacity * 0.45})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Left base (Adenine/Guanine)
        ctx.fillStyle = `rgba(6, 182, 212, ${opacity * 0.8})`;
        ctx.beginPath();
        ctx.arc(-offset, py, 2.2, 0, Math.PI * 2);
        ctx.fill();

        // Right base (Thymine/Cytosine)
        ctx.fillStyle = `rgba(59, 130, 246, ${opacity * 0.8})`;
        ctx.beginPath();
        ctx.arc(offset, py, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    // 5. Draw Pipette Micro-droplet
    const drawDroplet = (x: number, y: number, r: number, opacity: number) => {
      ctx.save();
      ctx.translate(x, y);

      // Teardrop shape
      ctx.beginPath();
      ctx.moveTo(0, -r * 1.5);
      ctx.bezierCurveTo(r, -r * 0.4, r, r, 0, r * 1.2);
      ctx.bezierCurveTo(-r, r, -r, -r * 0.4, 0, -r * 1.5);
      ctx.closePath();
      ctx.fillStyle = `rgba(6, 182, 212, ${opacity * 0.65})`;
      ctx.fill();
      ctx.strokeStyle = `rgba(14, 165, 233, ${opacity * 0.85})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Bioluminescent highlight
      ctx.fillStyle = `rgba(255, 255, 255, ${opacity * 0.8})`;
      ctx.beginPath();
      ctx.arc(-r * 0.25, -r * 0.1, r * 0.25, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    // 6. Draw Laboratory Crosshair Target
    const drawCrosshair = (x: number, y: number, size: number, opacity: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.strokeStyle = `rgba(6, 182, 212, ${opacity * 0.5})`;
      ctx.lineWidth = 0.8;

      ctx.beginPath();
      ctx.moveTo(-size, 0);
      ctx.lineTo(size, 0);
      ctx.moveTo(0, -size);
      ctx.lineTo(0, size);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, size * 0.5, 0, Math.PI * 2);
      ctx.stroke();

      ctx.restore();
    };

    let tick = 0;
    let lastRenderTime = 0;
    const FRAME_INTERVAL_MS = 38; // ~26 FPS desktop cap

    const drawFrame = (advanceMotion: boolean) => {
      if (advanceMotion) {
        tick += 0.011;
      }
      ctx.clearRect(0, 0, width, height);

      if (advanceMotion && mouseX > 0 && mouseY > 0) {
        for (let i = 0; i < objects.length; i++) {
          const mdx = objects[i].x - mouseX;
          const mdy = objects[i].y - mouseY;
          const mDist = Math.sqrt(mdx * mdx + mdy * mdy);

          if (mDist < 150) {
            const mAlpha = (1 - mDist / 150) * 0.28;
            ctx.beginPath();
            ctx.moveTo(objects[i].x, objects[i].y);
            ctx.lineTo(mouseX, mouseY);
            ctx.strokeStyle = `rgba(6, 182, 212, ${mAlpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Inter-particle covalent links (desktop animated or single static snapshot)
      for (let i = 0; i < objects.length; i++) {
        for (let j = i + 1; j < objects.length; j++) {
          const dx = objects[i].x - objects[j].x;
          const dy = objects[i].y - objects[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            const alpha = (1 - dist / 130) * 0.16;
            ctx.beginPath();
            ctx.moveTo(objects[i].x, objects[i].y);
            ctx.lineTo(objects[j].x, objects[j].y);
            ctx.strokeStyle = `rgba(14, 165, 233, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      objects.forEach((obj) => {
        if (advanceMotion) {
          obj.x += obj.vx * 1.4;
          obj.y += obj.vy * 1.4;
          obj.rotation += obj.rotSpeed * 1.4;

          if (mouseX > 0 && mouseY > 0) {
            const mdx = obj.x - mouseX;
            const mdy = obj.y - mouseY;
            const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
            if (mDist < 110 && mDist > 0) {
              const force = ((110 - mDist) / 110) * 0.35;
              obj.x += (mdx / mDist) * force;
              obj.y += (mdy / mDist) * force;
            }
          }

          if (obj.x < -30) obj.x = width + 30;
          if (obj.x > width + 30) obj.x = -30;
          if (obj.y < -30) obj.y = height + 30;
          if (obj.y > height + 30) obj.y = -30;
        }

        switch (obj.type) {
          case 'benzene':
            drawBenzene(obj.x, obj.y, obj.size, obj.rotation, obj.opacity);
            break;
          case 'glucose':
            drawGlucose(obj.x, obj.y, obj.size, obj.rotation, obj.opacity);
            break;
          case 'cuvette':
            drawCuvette(obj.x, obj.y, obj.size, obj.rotation, obj.opacity);
            break;
          case 'dna':
            drawDNA(obj.x, obj.y, obj.size, tick * 2 + obj.phase, obj.opacity);
            break;
          case 'droplet':
            drawDroplet(obj.x, obj.y, obj.size, obj.opacity);
            break;
          case 'crosshair':
            drawCrosshair(obj.x, obj.y, 8, obj.opacity);
            break;
          case 'formula':
            if (obj.label) {
              ctx.save();
              ctx.translate(obj.x, obj.y);
              ctx.font = '500 11px "JetBrains Mono", monospace';
              ctx.fillStyle = `rgba(14, 165, 233, ${obj.opacity * 0.8})`;
              ctx.fillText(obj.label, 0, 0);
              ctx.restore();
            }
            break;
          default:
            ctx.beginPath();
            ctx.arc(obj.x, obj.y, obj.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(6, 182, 212, ${obj.opacity * 0.7})`;
            ctx.fill();
            break;
        }
      });
    };

    // Draw one crisp initial frame; mobile & reduced-motion stop here cleanly
    drawFrame(false);

    if (prefersReducedMotion || isMobileOrCoarse) {
      return () => {
        if (resizeTimer) clearTimeout(resizeTimer);
        window.removeEventListener('resize', handleResize);
      };
    }

    const scheduleNextFrame = () => {
      if (isVisible && isIntersecting && !animationFrameId) {
        animationFrameId = requestAnimationFrame(loop);
      }
    };

    const loop = (now: number) => {
      animationFrameId = 0;
      if (!isVisible || !isIntersecting) return;
      if (now - lastRenderTime >= FRAME_INTERVAL_MS) {
        lastRenderTime = now;
        drawFrame(true);
      }
      scheduleNextFrame();
    };

    const handleVisibilityChange = () => {
      isVisible = !document.hidden;
      if (!isVisible && animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      } else if (isVisible) {
        scheduleNextFrame();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          isIntersecting = entries[0]?.isIntersecting ?? true;
          if (!isIntersecting && animationFrameId) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = 0;
          } else if (isIntersecting) {
            scheduleNextFrame();
          }
        },
        { threshold: 0.01 }
      );
      observer.observe(canvas);
    }

    scheduleNextFrame();

    return () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (observer) observer.disconnect();
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Ambient medical lab glow lights (desktop only to avoid mobile large-blur overdraw) */}
      <div className="hidden md:block absolute -top-40 -left-40 w-[460px] h-[460px] rounded-full bg-cyan-400/10 blur-[110px]" />
      <div className="hidden md:block absolute top-1/3 -right-40 w-[520px] h-[520px] rounded-full bg-blue-500/8 blur-[120px]" />
      <div className="hidden md:block absolute -bottom-40 left-1/4 w-[520px] h-[520px] rounded-full bg-teal-400/8 blur-[120px]" />

      {/* Biochemistry lattice canvas (single static render on mobile, 26 FPS cap on desktop) */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-65 md:opacity-75" />
    </div>
  );
};
