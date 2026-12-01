import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Testimonial {
  quote: string;
  name: string;
  company: string;
  project: string;
  image: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote: "El desarrollo de nuestra tienda virtual con Asenting superó todas las expectativas. La atención y la velocidad del sitio son impecables.",
    name: "María García",
    company: "ModaShop Online",
    project: "E-commerce + SEO",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop",
  },
  {
    quote: "Trabajar con el equipo de Asenting en nuestra aplicación de gestión fue muy fluido. Entendieron exactamente lo que necesitábamos.",
    name: "Carlos Mendoza",
    company: "MendTech Solutions",
    project: "Dashboard SaaS",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
  },
  {
    quote: "Nuestra presencia en Google mejoró notablemente desde que lanzamos el nuevo sitio web con Asenting. Los resultados hablan por sí solos.",
    name: "Laura Sánchez",
    company: "DentalCare Plus",
    project: "Web Corporativa + SEO",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop",
  },
];

const TestimonialsSection: React.FC = () => {
  const [featured, setFeatured] = useState(0);

  return (
    <section className="py-20 bg-background relative">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Lo que Dicen de <span className="text-gradient">Asenting</span>
          </h2>
          <p className="text-gray-300">
            La satisfacción de nuestros clientes respalda cada proyecto que entregamos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {TESTIMONIALS.map((testimonial, index) => (
            <button
              key={testimonial.name}
              type="button"
              onClick={() => setFeatured(index)}
              className={cn(
                'text-left dark-card rounded-xl p-6 relative border transition-all duration-300',
                featured === index
                  ? 'border-primary ring-1 ring-primary/40 -translate-y-1 shadow-xl shadow-primary/10'
                  : 'border-white/10 hover:border-primary/40'
              )}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex gap-1 text-amber-400" aria-label="5 de 5 estrellas">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-primary/15 text-primary">
                  {testimonial.project}
                </span>
              </div>

              <p className="text-gray-300 italic mb-6 leading-relaxed">"{testimonial.quote}"</p>

              <div className="flex items-center">
                <div className="w-11 h-11 rounded-full overflow-hidden mr-3.5 ring-2 ring-primary/30">
                  <img
                    src={testimonial.image}
                    alt={`${testimonial.name} de ${testimonial.company} - Testimonio sobre Asenting`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-medium text-white">{testimonial.name}</h4>
                  <p className="text-xs text-gray-400">{testimonial.company}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
