import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ServicesSection from '@/components/ServicesSection';
import ProjectEstimator from '@/components/ProjectEstimator';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useSEO } from '@/hooks/useSEO';

const Services = () => {
  const navigate = useNavigate();

  useSEO({
    title: 'Servicios de Desarrollo Web, Software & SEO',
    description:
      'Conoce los servicios y paquetes de Asenting: sitios web corporativos, tiendas virtuales, aplicaciones web a medida, Cloud y SEO técnico.',
    path: '/services',
  });

  const servicePackages = [
    {
      title: 'Sitio Web Corporativo',
      price: 'desde $900.000 COP',
      features: [
        'Diseño profesional, interactivo y responsive',
        'SEO técnico base + Open Graph + Sitemap',
        'Formulario de contacto y WhatsApp',
        'Enlaces a redes sociales',
        'Soporte incluido por 1 mes',
      ],
    },
    {
      title: 'Tienda Virtual',
      price: 'desde $1.900.000 COP',
      highlighted: true,
      features: [
        'Todo lo del paquete corporativo',
        'Catálogo interactivo con filtros',
        'Panel de administración e inventario',
        'Integración de pasarela de pagos',
        'Soporte incluido por 3 meses',
      ],
    },
    {
      title: 'Aplicación Web a Medida',
      price: 'desde $3.200.000 COP',
      features: [
        'Análisis de requerimientos y arquitectura',
        'Diseño UX/UI personalizado',
        'Desarrollo Full Stack escalable',
        'Integración de APIs y automatización',
        'Soporte incluido por 6 meses',
      ],
    },
  ];

  return (
    <div className="bg-background text-foreground min-h-screen">
      <Navbar />

      <main>
        <div className="pt-24 pb-10 md:pt-28 bg-[#0c1220] border-b border-white/5">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl md:text-5xl font-bold mb-4 text-gradient">Servicios de Asenting</h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl">
              Soluciones digitales completas para potenciar tu presencia online, automatizar procesos y escalar tu negocio.
            </p>
          </div>
        </div>

        <ServicesSection fullDisplay={true} />

        <div className="py-20 bg-[#0c1220]">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold mb-12 text-center">Paquetes de Servicios</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {servicePackages.map((pkg) => (
                <div
                  key={pkg.title}
                  className={`dark-card rounded-2xl p-7 border transition-all hover:-translate-y-1 ${
                    pkg.highlighted ? 'border-primary ring-1 ring-primary/40 shadow-xl shadow-primary/15' : 'border-white/10 hover:border-primary/40'
                  }`}
                >
                  <h3 className="text-xl font-bold mb-2 text-white">{pkg.title}</h3>
                  <p className="text-2xl font-bold text-primary mb-5">{pkg.price}</p>
                  <ul className="space-y-3 mb-7">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-gray-200">
                        <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    onClick={() => navigate('/contact', { state: { prefill: `Hola Asenting, me interesa el paquete "${pkg.title}".` } })}
                    className="w-full bg-primary hover:bg-primary/85 text-white"
                  >
                    Solicitar paquete
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <ProjectEstimator />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Services;
