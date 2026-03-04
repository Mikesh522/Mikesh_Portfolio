import { useEffect, useRef } from "react";

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrameId: number;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener("resize", resize);
    resize();

    // Particles
    const particleCount = Math.min(50, Math.floor((width * height) / 15000)); // Cap density
    const particles: { x: number; y: number; vx: number; vy: number; size: number }[] = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Gradient Mesh Background - More Colorful
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, "#0f172a"); // Slate 900
      gradient.addColorStop(0.5, "#1e1b4b"); // Indigo 950
      gradient.addColorStop(1, "#312e81"); // Indigo 900
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Subtle glowing orbs (mesh effect) - More Vibrant
      const time = Date.now() * 0.0005;
      const orb1X = width * 0.3 + Math.sin(time) * 100;
      const orb1Y = height * 0.4 + Math.cos(time * 0.8) * 100;
      const orb2X = width * 0.7 + Math.cos(time * 1.2) * 100;
      const orb2Y = height * 0.6 + Math.sin(time * 0.9) * 100;
      const orb3X = width * 0.5 + Math.sin(time * 0.5) * 150;
      const orb3Y = height * 0.8 + Math.cos(time * 0.6) * 150;

      const g1 = ctx.createRadialGradient(orb1X, orb1Y, 0, orb1X, orb1Y, 600);
      g1.addColorStop(0, "rgba(56, 189, 248, 0.15)"); // Sky blue
      g1.addColorStop(1, "transparent");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const g2 = ctx.createRadialGradient(orb2X, orb2Y, 0, orb2X, orb2Y, 600);
      g2.addColorStop(0, "rgba(168, 85, 247, 0.15)"); // Purple
      g2.addColorStop(1, "transparent");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      const g3 = ctx.createRadialGradient(orb3X, orb3Y, 0, orb3X, orb3Y, 600);
      g3.addColorStop(0, "rgba(236, 72, 153, 0.15)"); // Pink
      g3.addColorStop(1, "transparent");
      ctx.fillStyle = g3;
      ctx.fillRect(0, 0, width, height);

      // Update and draw particles
      ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
      ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
      ctx.lineWidth = 1;

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        // Bounce off edges
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Connecting lines
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[-1] w-full h-full pointer-events-none"
    />
  );
}
