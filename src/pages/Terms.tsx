import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useSEO } from '@/hooks/useSEO';
import { BRAND } from '@/lib/brand';

const Terms = () => {
  useSEO({
    title: 'Términos y Condiciones',
    description: 'Términos y condiciones de uso de los servicios digitales y desarrollo de software de Asenting.',
    path: '/terms',
  });

  return (
    <div className="bg-background text-foreground min-h-screen">
      <Navbar />

      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-3xl md:text-4xl font-bold mb-6 text-gradient">Términos y Condiciones</h1>

          <div className="prose prose-invert max-w-none">
            <p className="text-gray-400 mb-4">
              Última actualización: {new Date().toLocaleDateString('es-CO')}
            </p>

            <h2 className="text-xl font-bold mt-8 mb-4">1. Introducción</h2>
            <p className="text-gray-300 mb-4">
              Bienvenido a {BRAND.name}. Estos términos y condiciones rigen el uso de nuestro sitio web y los servicios de desarrollo de software, diseño web y consultoría tecnológica que ofrecemos.
            </p>

            <h2 className="text-xl font-bold mt-8 mb-4">2. Servicios</h2>
            <p className="text-gray-300 mb-4">
              {BRAND.name} ofrece servicios de desarrollo web, tiendas virtuales, aplicaciones a medida, arquitectura cloud y SEO técnico. El alcance, plazos y entregables de cada proyecto se acuerdan en una propuesta formal.
            </p>

            <h2 className="text-xl font-bold mt-8 mb-4">3. Propiedad Intelectual</h2>
            <p className="text-gray-300 mb-4">
              Todo el contenido publicado en este sitio web, incluidos textos, logotipos, gráficos y código, es propiedad de {BRAND.name} o de sus respectivos titulares y está protegido por las leyes vigentes.
            </p>

            <h2 className="text-xl font-bold mt-8 mb-4">4. Limitación de Responsabilidad</h2>
            <p className="text-gray-300 mb-4">
              {BRAND.name} no será responsable por daños indirectos o consecuentes derivados del uso indebido del sitio o de servicios de terceros integrados por solicitud del cliente.
            </p>

            <h2 className="text-xl font-bold mt-8 mb-4">5. Contacto</h2>
            <p className="text-gray-300 mb-4">
              Si tienes preguntas sobre estos términos, escríbenos a {BRAND.email}.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Terms;
