import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SkillsAnimation from '@/components/SkillsAnimation';
import StatsSection from '@/components/StatsSection';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useSEO } from '@/hooks/useSEO';

const About = () => {
  const navigate = useNavigate();

  useSEO({
    title: 'Sobre Nosotros',
    description:
      'Conoce a Asenting: nuestro equipo, historia, valores y stack tecnológico para crear software a medida, sitios web y soluciones cloud.',
    path: '/about',
  });

  return (
    <div className="bg-background text-foreground min-h-screen">
      <Navbar />

      <main>
        <div className="pt-24 pb-10 md:pt-28 bg-card border-b border-white/5">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl md:text-5xl font-bold mb-4 text-gradient">Sobre Asenting</h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl">
              Somos un equipo especializado en desarrollo de software, experiencias web interactivas y soluciones cloud enfocadas en resultados reales.
            </p>
          </div>
        </div>

        <div className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Nuestra Historia</h2>
                <p className="text-gray-300 mb-4">
                  Asenting nació de la pasión compartida por la ingeniería de software y el diseño digital. Nuestro equipo combina experiencia en frontend, backend, cloud y SEO técnico para transformar ideas en productos digitales exitosos.
                </p>
                <p className="text-gray-300 mb-4">
                  Con más de 5 años de experiencia colectiva, hemos acompañado a startups y empresas consolidadas a escalar su operación con plataformas rápidas, seguras y fáciles de usar.
                </p>
                <p className="text-gray-300">
                  Trabajamos con entregas transparentes, comunicación cercana y estándares de calidad empresarial en cada proyecto.
                </p>
              </div>
              <div className="order-first md:order-last">
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden border border-white/10">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=700"
                    alt="Equipo de desarrollo de software de Asenting colaborando en proyectos web y cloud"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-primary/20 backdrop-blur-sm opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">Asenting</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="py-16 bg-primary/10">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold mb-12 text-center">Nuestros Valores</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { emoji: '🤝', title: 'Colaboración', text: 'Trabajamos hombro a hombro contigo, con visibilidad total en cada sprint.' },
                { emoji: '💡', title: 'Innovación', text: 'Aplicamos tecnologías modernas, automatización y SEO técnico actualizado.' },
                { emoji: '🎯', title: 'Excelencia', text: 'Cuidamos rendimiento, seguridad y experiencia de usuario hasta el último detalle.' },
              ].map((val) => (
                <div key={val.title} className="text-center dark-card rounded-xl p-6 border border-white/10">
                  <div className="w-14 h-14 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                    {val.emoji}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{val.title}</h3>
                  <p className="text-gray-300 text-sm">{val.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="h-80 md:h-[400px] bg-card relative overflow-hidden border-y border-white/5">
          <SkillsAnimation />
        </div>

        <StatsSection />

        <div className="bg-primary/10 py-16">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">¿Listos para trabajar juntos?</h2>
            <p className="text-lg text-gray-300 mb-8">
              Cuéntanos tu idea y diseñemos juntos la solución ideal con Asenting.
            </p>
            <Button onClick={() => navigate('/contact')} className="bg-primary hover:bg-primary/85 text-white">
              Contáctanos
            </Button>
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default About;
