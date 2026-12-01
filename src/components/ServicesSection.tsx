import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Clock, Code2, Cloud, Gauge, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ServicesSectionProps {
  fullDisplay?: boolean;
}

const SERVICES = [
  {
    id: 'fullstack',
    title: 'Desarrollo Full Stack React & Node.js',
    description:
      'Aplicaciones web rápidas e interactivas con React, TypeScript y Node.js. Arquitectura limpia y optimizada para conversión.',
    timeline: '3 - 8 semanas',
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    deliverables: ['Diseño responsive a medida', 'Panel administrativo', 'Despliegue y documentación'],
    icon: Code2,
  },
  {
    id: 'ecommerce',
    title: 'Tiendas Virtuales & E-commerce',
    description:
      'Plataformas de venta online con catálogo dinámico, carrito optimizado, pasarelas de pago e inventario en tiempo real.',
    timeline: '3 - 5 semanas',
    stack: ['React', 'Stripe / Wompi', 'SEO E-commerce', 'Analytics'],
    deliverables: ['Checkout rápido', 'Gestión de pedidos e inventario', 'Optimización SEO de productos'],
    icon: Layers,
  },
  {
    id: 'seo',
    title: 'SEO Técnico & Core Web Vitals',
    description:
      'Posicionamiento orgánico real: datos estructurados Schema.org, Open Graph, sitemap automático y velocidad optimizada.',
    timeline: '1 - 3 semanas',
    stack: ['Schema.org', 'Open Graph', 'Lighthouse 95+', 'Analytics'],
    deliverables: ['Auditoría técnica completa', 'Metadatos y JSON-LD', 'Mejora de velocidad LCP/INP'],
    icon: Gauge,
  },
  {
    id: 'cloud',
    title: 'Cloud, APIs & Microservicios',
    description:
      'APIs REST/GraphQL, contenedores Docker, CI/CD automatizado y despliegue escalable en AWS, Azure o Google Cloud.',
    timeline: '4 - 8 semanas',
    stack: ['Docker', 'AWS', 'CI/CD', 'GraphQL / REST'],
    deliverables: ['Arquitectura escalable', 'Pipelines automatizados', 'Monitoreo y alertas'],
    icon: Cloud,
  },
  {
    id: 'qa',
    title: 'Testing, Seguridad & Performance',
    description:
      'Pruebas automatizadas, auditorías de seguridad web y optimización de rendimiento para operaciones críticas.',
    timeline: '2 - 4 semanas',
    stack: ['Playwright', 'Vitest / Jest', 'OWASP', 'Caching'],
    deliverables: ['Suite de pruebas automatizadas', 'Hardening de seguridad', 'Reporte de rendimiento'],
    icon: ShieldCheck,
  },
  {
    id: 'ia',
    title: 'Automatización & Integración con IA',
    description:
      'Asistentes inteligentes, automatización de flujos y conexión de tus sistemas internos con APIs modernas.',
    timeline: '2 - 6 semanas',
    stack: ['APIs IA', 'Webhooks', 'Node.js', 'Python'],
    deliverables: ['Flujos automatizados', 'Integración con CRM/WhatsApp', 'Panel de control'],
    icon: Sparkles,
  },
];

const ServicesSection: React.FC<ServicesSectionProps> = ({ fullDisplay = false }) => {
  const navigate = useNavigate();
  const displayedServices = fullDisplay ? SERVICES : SERVICES.slice(0, 3);
  const [activeId, setActiveId] = useState<string>(displayedServices[0].id);

  const selected = displayedServices.find((s) => s.id === activeId) ?? displayedServices[0];

  const handleQuoteService = () => {
    const estimator = document.getElementById('cotizador');
    if (estimator) {
      estimator.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/contact');
    }
  };

  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-4">
        {!fullDisplay ? (
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Servicios de <span className="text-gradient">Asenting</span>
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Haz clic en cualquier servicio para ver entregables, tecnologías y tiempos estimados.
            </p>
          </div>
        ) : (
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Desarrollo de Software Enterprise & Arquitectura Escalable
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl">
              Selecciona una especialidad para explorar cómo trabajamos en Asenting.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedServices.map((service) => {
            const Icon = service.icon;
            const isSelected = service.id === selected.id;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveId(service.id)}
                className={cn(
                  'text-left dark-card rounded-xl p-6 border transition-all duration-300 hover:-translate-y-1',
                  isSelected
                    ? 'border-primary ring-1 ring-primary/40 shadow-lg shadow-primary/15'
                    : 'border-white/10 hover:border-primary/40'
                )}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/15 text-primary flex items-center justify-center mb-5">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-2.5 text-white">{service.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">{service.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {service.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-gray-300 border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive detail drawer */}
        <div className="mt-8 dark-card rounded-2xl p-6 md:p-8 border border-primary/30 bg-gradient-to-r from-[#121726] to-[#171d33]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-accent bg-accent/10 px-3 py-1 rounded-full">
                <Clock className="h-3.5 w-3.5" />
                Tiempo estimado: {selected.timeline}
              </div>
              <h3 className="text-2xl font-bold text-white">{selected.title}</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                {selected.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-200">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="shrink-0">
              <Button
                onClick={handleQuoteService}
                className="bg-primary hover:bg-primary/85 text-white w-full lg:w-auto"
              >
                Cotizar este servicio
              </Button>
            </div>
          </div>
        </div>

        {fullDisplay && (
          <div className="mt-16">
            <h3 className="text-xl md:text-2xl font-bold mb-6">Nuestro Proceso de Trabajo</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { step: '1', title: 'Análisis', text: 'Estudiamos las necesidades de tu negocio y definimos métricas claras.' },
                { step: '2', title: 'Arquitectura', text: 'Diseñamos UX, stack tecnológico y estructura SEO desde el día uno.' },
                { step: '3', title: 'Desarrollo Ágil', text: 'Entregas semanales navegables para validar cada avance contigo.' },
                { step: '4', title: 'Lanzamiento & Soporte', text: 'Despliegue seguro, monitoreo y acompañamiento continuo.' },
              ].map((item) => (
                <div
                  key={item.step}
                  className="dark-card rounded-xl p-6 border border-white/10 hover:border-primary/40 transition-colors"
                >
                  <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center mb-4">
                    <span className="text-primary font-bold">{item.step}</span>
                  </div>
                  <h4 className="font-bold mb-2 text-white">{item.title}</h4>
                  <p className="text-gray-300 text-sm">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ServicesSection;
