import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const FAQS = [
  {
    q: '¿Cuánto tarda Asenting en entregar un proyecto web o software a medida?',
    a: 'Un sitio web corporativo o landing optimizada toma entre 2 y 3 semanas, una tienda virtual entre 3 y 5 semanas y una aplicación web a medida entre 6 y 12 semanas, siempre con entregas parciales semanales.',
  },
  {
    q: '¿Todos los proyectos incluyen SEO técnico y optimización de velocidad?',
    a: 'Sí. Cada entrega de Asenting incluye estructura semántica HTML5, metadatos Open Graph y Twitter Card, sitemap XML, datos estructurados JSON-LD y optimización de Core Web Vitals.',
  },
  {
    q: '¿Ofrecen soporte y mantenimiento después del lanzamiento?',
    a: 'Sí, incluimos acompañamiento post-lanzamiento y planes de soporte evolutivo para nuevas funcionalidades, monitoreo, copias de seguridad y actualizaciones.',
  },
  {
    q: '¿Puedo empezar con una versión inicial y escalar el proyecto después?',
    a: 'Totalmente. Diseñamos la arquitectura de forma modular para que puedas lanzar rápido tu MVP y sumar pagos, integraciones con IA o apps móviles sin rehacer el código.',
  },
];

const FaqSection: React.FC = () => {
  return (
    <section id="faq" className="py-20 bg-background">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            Preguntas <span className="text-gradient">Frecuentes</span>
          </h2>
          <p className="text-gray-300">
            Respuestas claras sobre tiempos, SEO, entregas y soporte en Asenting.
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {FAQS.map((item, idx) => (
            <AccordionItem
              key={idx}
              value={`faq-${idx}`}
              className="dark-card rounded-xl border border-white/10 px-5"
            >
              <AccordionTrigger className="text-left text-white hover:no-underline hover:text-primary py-5">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-gray-300 pb-5 leading-relaxed">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FaqSection;

