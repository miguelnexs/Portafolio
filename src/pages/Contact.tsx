import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContactSection from '@/components/ContactSection';
import WhatsAppButton from '@/components/WhatsAppButton';
import { useLocation } from 'react-router-dom';
import { useSEO } from '@/hooks/useSEO';
import { BRAND } from '@/lib/brand';

const Contact = () => {
  const location = useLocation();
  const state = location.state as { prefill?: string } | null;

  useSEO({
    title: 'Contacto',
    description:
      'Contacta al equipo de Asenting en Pereira, Colombia o vía WhatsApp y correo electrónico para cotizar tu proyecto web o de software.',
    path: '/contact',
  });

  return (
    <div className="bg-background text-foreground min-h-screen">
      <Navbar />

      <main>
        <div className="pt-24 pb-10 md:pt-28 bg-card border-b border-white/5">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl md:text-5xl font-bold mb-4 text-gradient">Contacto</h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl">
              ¿Tienes un proyecto en mente? En Asenting estamos listos para escucharte y proponerte un plan claro.
            </p>
          </div>
        </div>

        <ContactSection prefillMessage={state?.prefill ?? ''} />

        <div className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
              <div>
                <h2 className="text-2xl font-bold mb-6">Dónde Estamos</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-primary uppercase">Ubicación</h3>
                    <p className="text-gray-300">{BRAND.address}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-primary uppercase">Email</h3>
                    <p className="text-gray-300">{BRAND.email}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-primary uppercase">Teléfono</h3>
                    <p className="text-gray-300">{BRAND.phoneDisplay}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-primary uppercase">Horario de Atención</h3>
                    <p className="text-gray-300">Lunes a Viernes, 9:00 AM - 6:00 PM (COT)</p>
                  </div>
                </div>
              </div>

              <div className="h-[380px] bg-card relative overflow-hidden rounded-xl border border-white/10">
                <iframe
                  title="Ubicación de Asenting en Pereira, Colombia"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d254508.516089379!2d-75.8946!3d4.8133!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e38653255610b7b%3A0x6284bba670ab8b2b!2sPereira%2C%20Risaralda%2C%20Colombia!5e0!3m2!1ses!2sco!4v1234567890!5m2!1ses!2sco"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Contact;
