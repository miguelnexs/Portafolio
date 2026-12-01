import React, { useEffect, useRef, useState } from 'react';

interface Skill {
  name: string;
  size: number;
  color: string;
  speed: number;
  summary: string;
}

const SKILLS: Skill[] = [
  { name: 'React', size: 80, color: '#61DAFB', speed: 0.45, summary: 'Interfaces rápidas, modulares e interactivas.' },
  { name: 'TypeScript', size: 82, color: '#3178C6', speed: 0.35, summary: 'Código tipado, mantenible y libre de errores silenciosos.' },
  { name: 'Node.js', size: 78, color: '#339933', speed: 0.5, summary: 'APIs escalables y backends en tiempo real.' },
  { name: 'Next.js', size: 72, color: '#E2E8F0', speed: 0.38, summary: 'SSR y rendimiento óptimo para SEO técnico.' },
  { name: 'Python', size: 72, color: '#F7DF1E', speed: 0.4, summary: 'Automatización, datos y microservicios con FastAPI.' },
  { name: 'PostgreSQL', size: 74, color: '#38BDF8', speed: 0.36, summary: 'Bases de datos relacionales robustas y seguras.' },
  { name: 'Docker', size: 68, color: '#2496ED', speed: 0.42, summary: 'Despliegues reproducibles en cualquier nube.' },
  { name: 'AWS', size: 66, color: '#FF9900', speed: 0.38, summary: 'Infraestructura cloud-native y alta disponibilidad.' },
  { name: 'SEO', size: 74, color: '#A855F7', speed: 0.44, summary: 'Core Web Vitals, Schema.org y posicionamiento orgánico.' },
  { name: 'UI/UX', size: 74, color: '#FF3E81', speed: 0.34, summary: 'Diseño enfocado en conversión y experiencia fluida.' },
  { name: 'GraphQL', size: 64, color: '#E535AB', speed: 0.4, summary: 'Consultas eficientes para apps web y móviles.' },
  { name: 'Tailwind', size: 68, color: '#06B6D4', speed: 0.46, summary: 'Sistemas de diseño consistentes y responsive.' },
];

const SkillsAnimation: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    const pointer = { x: -999, y: -999, active: false };

    const handleResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    const nodes = SKILLS.map((skill) => ({
      ...skill,
      x: Math.max(skill.size, Math.random() * Math.max(canvas.width - skill.size, 100)),
      y: Math.max(skill.size, Math.random() * Math.max(canvas.height - skill.size, 100)),
      dx: (Math.random() - 0.5) * skill.speed * 1.6,
      dy: (Math.random() - 0.5) * skill.speed * 1.6,
    }));

    const onPointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      const hit = nodes.find((n) => Math.hypot(n.x - cx, n.y - cy) <= n.size / 2 + 6);
      if (hit) setSelectedSkill(hit);
    };

    canvas.addEventListener('mousemove', onPointerMove);
    canvas.addEventListener('mouseleave', onPointerLeave);
    canvas.addEventListener('click', onClick);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw subtle constellation lines between close bubbles
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dist = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
          if (dist < 170) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${(1 - dist / 170) * 0.28})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      nodes.forEach((node) => {
        if (pointer.active) {
          const dx = node.x - pointer.x;
          const dy = node.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 120 && dist > 1) {
            node.dx += (dx / dist) * 0.08;
            node.dy += (dy / dist) * 0.08;
          }
        }

        // Gentle speed cap
        const maxSpeed = 1.6;
        node.dx = Math.max(-maxSpeed, Math.min(maxSpeed, node.dx * 0.995));
        node.dy = Math.max(-maxSpeed, Math.min(maxSpeed, node.dy * 0.995));

        node.x += node.dx;
        node.y += node.dy;

        const r = node.size / 2;
        if (node.x < r) { node.x = r; node.dx = Math.abs(node.dx); }
        if (node.x > canvas.width - r) { node.x = canvas.width - r; node.dx = -Math.abs(node.dx); }
        if (node.y < r) { node.y = r; node.dy = Math.abs(node.dy); }
        if (node.y > canvas.height - r) { node.y = canvas.height - r; node.dy = -Math.abs(node.dy); }

        const isHovered = pointer.active && Math.hypot(node.x - pointer.x, node.y - pointer.y) <= r + 4;

        ctx.beginPath();
        ctx.arc(node.x, node.y, isHovered ? r + 4 : r, 0, Math.PI * 2);
        ctx.fillStyle = isHovered ? `${node.color}38` : `${node.color}1C`;
        ctx.fill();
        ctx.strokeStyle = node.color;
        ctx.lineWidth = isHovered ? 2.5 : 1.5;
        ctx.stroke();

        ctx.fillStyle = '#F8FAFC';
        ctx.font = `500 ${Math.max(11, Math.floor(node.size / 5.2))}px Poppins, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(node.name, node.x, node.y);
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', onPointerMove);
      canvas.removeEventListener('mouseleave', onPointerLeave);
      canvas.removeEventListener('click', onClick);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="w-full h-full relative select-none">
      <canvas ref={canvasRef} className="w-full h-full cursor-pointer" />
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 px-4 py-2 rounded-full bg-background/85 backdrop-blur-md border border-white/10 text-xs sm:text-sm text-gray-200 shadow-lg max-w-[92%] text-center">
        {selectedSkill ? (
          <span>
            <strong style={{ color: selectedSkill.color }}>{selectedSkill.name}:</strong>{' '}
            {selectedSkill.summary}
          </span>
        ) : (
          <span>Mueve el cursor o haz clic en cualquier tecnología para explorar el stack de Asenting</span>
        )}
      </div>
    </div>
  );
};

export default SkillsAnimation;
