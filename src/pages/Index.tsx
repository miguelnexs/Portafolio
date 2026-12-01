import React, { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import ProjectsSection from '@/components/ProjectsSection';
import SkillsAnimation from '@/components/SkillsAnimation';
import TestimonialsSection from '@/components/TestimonialsSection';
import StatsSection from '@/components/StatsSection';
import ProjectEstimator from '@/components/ProjectEstimator';
import FaqSection from '@/components/FaqSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Button } from "@/components/ui/button";
import { useLocation, useNavigate } from 'react-router-dom';
import { useSEO } from '@/hooks/useSEO';

const Index = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useSEO({
    title: 'Asenting | Desarrollo de Software, Aplicaciones Web, Cloud & SEO',
    description:
      'Asenting desarrolla software a medida, aplicaciones web interactivas, tiendas virtuales, APIs escalables y SEO técnico en React, TypeScript y Node.js.',
    path: '/',
  });

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        window.setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 100);
      }
    }
  }, [location.hash]);

  return (
    <div className="bg-background text-foreground min-h-screen">
      <Navbar />

      <main>
        <HeroSection />

        <div className="h-80 md:h-[440px] bg-card relative overflow-hidden border-y border-white/5">
          <SkillsAnimation />
        </div>

        <ServicesSection />

        <div className="bg-primary/10 py-14">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Soluciones tecnológicas integrales con Asenting
            </h2>
            <p className="text-base md:text-lg text-gray-300 mb-7">
              Explora todos nuestros servicios y paquetes diseñados para escalar tu negocio digital.
            </p>
            <Button
              onClick={() => navigate('/services')}
              className="bg-primary hover:bg-primary/85 text-white"
            >
              Conocer todos los servicios
            </Button>
          </div>
        </div>

        <StatsSection />

        <ProjectsSection />

        <ProjectEstimator />

        <TestimonialsSection />

        <FaqSection />

        <ContactSection />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
