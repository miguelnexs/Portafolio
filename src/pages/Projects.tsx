import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProjectsSection from '@/components/ProjectsSection';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useSEO } from '@/hooks/useSEO';

const Projects = () => {
  const navigate = useNavigate();

  useSEO({
    title: 'Proyectos & Casos de Éxito',
    description:
      'Explora el portafolio interactivo de Asenting: dashboards empresariales, tiendas virtuales, plataformas educativas, reservas y apps móviles.',
    path: '/projects',
  });

  return (
    <div className="bg-background text-foreground min-h-screen">
      <Navbar />

      <main>
        <div className="pt-24 pb-10 md:pt-28 bg-card border-b border-white/5">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl md:text-5xl font-bold mb-4 text-gradient">Proyectos de Asenting</h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl">
              Explora nuestros casos de éxito en desarrollo web, e-commerce, dashboards administrativos y aplicaciones móviles.
            </p>
          </div>
        </div>

        <ProjectsSection fullDisplay={true} />

        <div className="bg-primary/10 py-16">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              ¿Tienes un proyecto en mente?
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              En Asenting convertimos tus ideas en productos digitales rápidos, modernos y posicionados en Google.
            </p>
            <Button
              onClick={() => navigate('/contact')}
              className="bg-primary hover:bg-primary/85 text-white px-7"
            >
              Hablemos de tu proyecto
            </Button>
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Projects;
