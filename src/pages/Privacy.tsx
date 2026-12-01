import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useSEO } from '@/hooks/useSEO';
import { BRAND } from '@/lib/brand';

const Privacy = () => {
  useSEO({
    title: 'Política de Privacidad',
    description: 'Política de privacidad y tratamiento de datos personales de Asenting.',
    path: '/privacy',
  });

  return (
    <div className="bg-background text-foreground min-h-screen">
      <Navbar />

      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-3xl md:text-4xl font-bold mb-6 text-gradient">Política de Privacidad</h1>

          <div className="prose prose-invert max-w-none">
            <p className="text-gray-400 mb-4">
              Última actualización: {new Date().toLocaleDateString('es-CO')}
            </p>

            <h2 className="text-xl font-bold mt-8 mb-4">1. Información que Recopilamos</h2>
            <p className="text-gray-300 mb-4">
              En {BRAND.name} recopilamos únicamente la información que compartes voluntariamente mediante nuestros formularios de contacto o canales de mensajería (nombre, correo, teléfono y detalles de tu proyecto).
            </p>

            <h2 className="text-xl font-bold mt-8 mb-4">2. Uso de la Información</h2>
            <ul className="list-disc pl-5 text-gray-300 mb-4 space-y-1">
              <li>Responder consultas y preparar cotizaciones solicitadas</li>
              <li>Brindar soporte y seguimiento a proyectos activos</li>
              <li>Cumplir obligaciones legales aplicables</li>
            </ul>

            <h2 className="text-xl font-bold mt-8 mb-4">3. Protección y Confidencialidad</h2>
            <p className="text-gray-300 mb-4">
              No vendemos ni transferimos tus datos personales a terceros. Aplicamos buenas prácticas de seguridad para proteger tus comunicaciones.
            </p>

            <h2 className="text-xl font-bold mt-8 mb-4">4. Contacto</h2>
            <p className="text-gray-300 mb-4">
              Para ejercer tus derechos de acceso, rectificación o eliminación de datos, contáctanos en {BRAND.privacyEmail}.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Privacy;
