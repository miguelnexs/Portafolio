import React, { useState, useEffect } from 'react';
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Home, Settings, Users, Phone, Briefcase, Calculator } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BRAND } from '@/lib/brand';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      if (!isOpen) setIsScrolled(y > 10);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const navLinks = [
    { name: 'Inicio', href: '/', icon: Home },
    { name: 'Servicios', href: '/services', icon: Settings },
    { name: 'Proyectos', href: '/projects', icon: Briefcase },
    { name: 'Sobre Nosotros', href: '/about', icon: Users },
    { name: 'Contacto', href: '/contact', icon: Phone },
  ];

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const handleGoToEstimator = () => {
    setIsOpen(false);
    if (location.pathname === '/') {
      document.getElementById('cotizador')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#cotizador');
    }
  };

  return (
    <nav
      className={cn(
        "fixed w-full top-0 z-50 transition-all duration-300",
        isOpen
          ? "bg-background shadow-md"
          : isScrolled
            ? "bg-background/90 backdrop-blur-md shadow-md border-b border-white/5"
            : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4 py-3.5 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2.5 z-50 relative group">
          <img
            src={BRAND.logoUrl}
            alt="Logo de Asenting"
            width={36}
            height={36}
            className="w-9 h-9 rounded-lg ring-1 ring-primary/40 shadow-sm group-hover:scale-105 transition-transform"
          />
          <span className="font-bold text-xl md:text-2xl tracking-tight text-gradient">
            Asen<span className="text-white">ting</span>
          </span>
        </Link>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={cn(
                "relative text-sm font-medium after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 hover:after:w-full after:bg-primary after:transition-all after:duration-300",
                isActive(link.href)
                  ? "text-white after:w-full"
                  : "text-gray-300 hover:text-white"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Button
            variant="outline"
            size="sm"
            onClick={handleGoToEstimator}
            className="border-primary/40 text-primary hover:bg-primary/15"
          >
            <Calculator className="mr-1.5 h-4 w-4" />
            Cotizar
          </Button>
          <Link to="/contact">
            <Button size="sm" className="bg-primary hover:bg-primary/80 text-white">
              Contáctanos
            </Button>
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className={cn(
            "md:hidden relative w-9 h-9 flex flex-col justify-center items-center z-50 transition-transform duration-300",
            isOpen && "rotate-180"
          )}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isOpen}
        >
          <div className={cn(
            "w-6 h-0.5 bg-white rounded-full transition-all duration-300",
            isOpen ? "rotate-45 translate-y-0.5" : "-translate-y-1.5"
          )} />
          <div className={cn(
            "w-6 h-0.5 bg-white rounded-full transition-all duration-300",
            isOpen ? "opacity-0 scale-0" : "opacity-100 scale-100"
          )} />
          <div className={cn(
            "w-6 h-0.5 bg-white rounded-full transition-all duration-300",
            isOpen ? "-rotate-45 -translate-y-0.5" : "translate-y-1.5"
          )} />
        </button>
      </div>

      {/* Scroll progress bar */}
      <div className="h-[2px] w-full bg-transparent overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary via-secondary to-accent transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Mobile menu overlay */}
      <div
        className={cn(
          "md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm transition-all duration-300 z-40",
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        )}
        onClick={() => setIsOpen(false)}
      />

      {/* Mobile menu */}
      <div
        className={cn(
          "md:hidden fixed right-0 top-0 h-full w-80 max-w-[85vw] bg-background shadow-2xl transition-transform duration-300 ease-out z-40 border-l border-white/10",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex flex-col h-full pt-24 pb-8 px-6">
          <div className="flex-1 space-y-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className={cn(
                    "flex items-center space-x-4 p-3.5 rounded-xl transition-all duration-200 border",
                    isActive(link.href)
                      ? "bg-primary/20 text-white border-primary/30"
                      : "text-gray-300 hover:text-white border-transparent hover:bg-white/5"
                  )}
                >
                  <div className={cn(
                    "w-9 h-9 rounded-lg flex items-center justify-center",
                    isActive(link.href) ? "bg-primary text-white" : "bg-white/5"
                  )}>
                    <Icon size={18} />
                  </div>
                  <span className="font-medium">{link.name}</span>
                </Link>
              );
            })}
          </div>

          <div className="space-y-3 mt-6">
            <Button
              variant="outline"
              onClick={handleGoToEstimator}
              className="w-full py-5 border-primary/40 text-primary hover:bg-primary/15"
            >
              <Calculator className="mr-2" size={18} />
              Cotizador interactivo
            </Button>
            <Link to="/contact" className="block">
              <Button className="w-full py-5 bg-gradient-to-r from-primary to-secondary text-white font-semibold">
                <Phone className="mr-2" size={18} />
                Contáctanos
              </Button>
            </Link>
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm font-medium text-gray-300">{BRAND.name}</p>
            <p className="text-xs text-gray-500 mt-0.5">{BRAND.tagline}</p>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
