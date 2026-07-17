import { useEffect, useRef } from 'react';

export default function AnimatedBackground({ variant = 'default' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    const particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.3 + 0.1,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.speedX;
        p.y += p.speedY;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(139, 92, 246, ${p.opacity})`;
        ctx.fill();
      });
      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-base" />
      <div className="absolute inset-0 grid-bg opacity-40" />

      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-indigo-600/20 blur-[120px] animate-pulse-glow" />
      <div className="absolute top-[30%] right-[-15%] w-[500px] h-[500px] rounded-full bg-violet-600/15 blur-[100px] animate-pulse-glow" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-[-10%] left-[20%] w-[700px] h-[700px] rounded-full bg-purple-600/10 blur-[130px] animate-pulse-glow" style={{ animationDelay: '4s' }} />
      <div className="absolute top-[60%] left-[-5%] w-[400px] h-[400px] rounded-full bg-blue-600/10 blur-[90px] animate-float-slow" />

      {variant === 'landing' && (
        <>
          <div className="absolute top-[15%] right-[25%] w-[300px] h-[300px] rounded-full bg-indigo-500/8 blur-[80px] animate-float" />
          <div className="absolute bottom-[20%] right-[10%] w-[250px] h-[250px] rounded-full bg-violet-500/8 blur-[70px] animate-float-delayed" />
        </>
      )}

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-base/50 to-base" />
      <canvas ref={canvasRef} className="absolute inset-0 opacity-60" />
    </div>
  );
}
