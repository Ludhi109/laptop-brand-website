import React, { useEffect, useRef, useState } from 'react';

export default function BackgroundEffects() {
  const canvasRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    // 1. Mouse position tracking for cursor glow
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      if (!isHovered) setIsHovered(true);
    };

    const handleMouseLeave = () => {
      setIsHovered(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    // 2. High-performance canvas particle system
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle class definition
    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.5 + 0.5;
        this.speedX = Math.random() * 0.2 - 0.1;
        this.speedY = Math.random() * -0.3 - 0.1; // Float upwards
        this.alpha = Math.random() * 0.5 + 0.1;
        this.decay = Math.random() * 0.002 + 0.0005;
        this.color = Math.random() > 0.4 ? '#00f2fe' : '#7928ca'; // Cyan or Purple
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.alpha -= this.decay;

        if (this.alpha <= 0 || this.y < -10 || this.x < -10 || this.x > canvas.width + 10) {
          this.reset();
          this.y = canvas.height + 10; // start from bottom again
        }
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    const particleCount = Math.min(60, Math.floor(window.innerWidth / 20));
    const particles = Array.from({ length: particleCount }, () => new Particle());

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update and draw particles
      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isHovered]);

  return (
    <>
      {/* HTML5 Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0"
      />

      {/* Volumetric Ambient Background Spotlights */}
      <div className="fixed top-[-10%] left-[-10%] ambient-glow-blue opacity-50 z-0 pointer-events-none" />
      <div className="fixed bottom-[-15%] right-[-10%] ambient-glow-purple opacity-40 z-0 pointer-events-none" />
      <div className="fixed top-[40%] right-[15%] ambient-glow-blue opacity-30 z-0 pointer-events-none" />

      {/* Smooth Cursor Follower Radial Glow */}
      <div
        className="fixed w-[350px] h-[350px] rounded-full pointer-events-none z-10 transition-opacity duration-700 ease-out"
        style={{
          left: `${mousePos.x - 175}px`,
          top: `${mousePos.y - 175}px`,
          opacity: isHovered ? 0.35 : 0,
          background: 'radial-gradient(circle, rgba(0, 242, 254, 0.15) 0%, rgba(121, 40, 202, 0.05) 50%, transparent 70%)',
          filter: 'blur(30px)',
        }}
      />
    </>
  );
}
