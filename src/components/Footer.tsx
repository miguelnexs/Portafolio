import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND } from '@/lib/brand';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0c1220] border-t border-white/5 py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <Link to="/" className="inline-flex items-center gap-2.5 group">
              <img
                src={BRAND.logoUrl}
                alt="Logo de Asenting"
                width={34}
                height={34}
                loading="lazy"
                className="w-8 h-8 rounded-lg ring-1 ring-primary/40"
              />
              <span className="font-bold text-xl md:text-2xl text-gradient">
                Asen<span className="text-white">ting</span>
              </span>
            </Link>
            <p className="text-gray-400 mt-2 text-sm max-w-xs">
              {BRAND.tagline}. Software escalable, experiencias interactivas y SEO técnico.
            </p>
          </div>

          <nav aria-label="Navegación del pie de página" className="flex flex-wrap gap-4 md:gap-6 justify-center">
            <Link to="/" className="text-gray-300 hover:text-primary px-2 py-1 transition-colors">Inicio</Link>
            <Link to="/services" className="text-gray-300 hover:text-primary px-2 py-1 transition-colors">Servicios</Link>
            <Link to="/projects" className="text-gray-300 hover:text-primary px-2 py-1 transition-colors">Proyectos</Link>
            <Link to="/about" className="text-gray-300 hover:text-primary px-2 py-1 transition-colors">Sobre Nosotros</Link>
            <Link to="/contact" className="text-gray-300 hover:text-primary px-2 py-1 transition-colors">Contacto</Link>
          </nav>
        </div>

        <div className="border-t border-white/5 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 gap-4">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} {BRAND.name}. Todos los derechos reservados · {BRAND.city}
          </p>
          <div className="flex gap-4">
            <Link to="/terms" className="hover:text-primary transition-colors">Términos</Link>
            <Link to="/privacy" className="hover:text-primary transition-colors">Privacidad</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
