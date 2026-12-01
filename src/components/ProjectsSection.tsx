import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ArrowUpRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '@/lib/brand';

interface ProjectsSectionProps {
  fullDisplay?: boolean;
}

interface Project {
  id: string;
  title: string;
  category: 'Dashboard' | 'E-commerce' | 'E-learning' | 'Reservas' | 'Móvil' | 'Web';
  description: string;
  challenge: string;
  impact: string[];
  image: string;
  tags: string[];
}

const PROJECTS: Project[] = [
  {
    id: 'localix',
    title: 'Localix - Dashboard Administrativo',
    category: 'Dashboard',
    description:
      'Plataforma de gestión empresarial con métricas en tiempo real, control de inventario y reportes automatizados.',
    challenge: 'Unificar ventas, inventario y reportes financieros en una sola vista rápida para equipos operativos.',
    impact: ['+45% velocidad en cierres diarios', 'Control de inventario en tiempo real', 'Roles y permisos granulares'],
    image: '/proyectos_img/localix.png',
    tags: ['Dashboard', 'React', 'TypeScript'],
  },
  {
    id: 'cgbycaro',
    title: 'CGByCaro - Tienda Virtual',
    category: 'E-commerce',
    description:
      'Tienda virtual moderna con catálogo interactivo, carrito persistente y pasarela de pagos integrada.',
    challenge: 'Reducir la fricción en compra móvil y elevar la conversión orgánica en buscadores.',
    impact: ['Checkout optimizado en 3 pasos', 'SEO estructurado por producto', 'Gestión ágil de catálogo'],
    image: '/proyectos_img/cgbycaro.png',
    tags: ['E-commerce', 'Tienda Virtual', 'React'],
  },
  {
    id: 'cursos',
    title: 'Plataforma de Cursos Online',
    category: 'E-learning',
    description:
      'Sistema de formación virtual con reproductor de clases, evaluaciones, progreso y certificados automáticos.',
    challenge: 'Permitir escalar cientos de estudiantes concurrentes con seguimiento claro de avance.',
    impact: ['Seguimiento por módulo', 'Certificados automáticos', 'Interfaz intuitiva en móvil'],
    image: '/proyectos_img/cursos.png',
    tags: ['E-learning', 'Educación', 'React'],
  },
  {
    id: 'reservas',
    title: 'Sistema de Reservas para Restaurante',
    category: 'Reservas',
    description:
      'Aplicación web para reservas con calendario interactivo, disponibilidad de mesas y confirmaciones automáticas.',
    challenge: 'Eliminar reservas duplicadas y automatizar la confirmación con los comensales.',
    impact: ['Calendario en tiempo real', 'Menos ausencias con recordatorios', 'Panel para recepción'],
    image: '/proyectos_img/reservas.png',
    tags: ['Reservas', 'Restaurante', 'React'],
  },
  {
    id: 'blog',
    title: 'Blog Interactivo de Viajes',
    category: 'Web',
    description:
      'Plataforma editorial optimizada para SEO con guías, reseñas y experiencia de lectura ultrarrápida.',
    challenge: 'Lograr carga instantánea con contenido visual pesado y posicionamiento orgánico.',
    impact: ['Imágenes lazy-loaded', 'Arquitectura SEO semántica', 'Navegación fluida por destinos'],
    image: '/proyectos_img/blog.png',
    tags: ['Blog', 'SEO', 'React'],
  },
  {
    id: 'movil',
    title: 'App Móvil Empresarial',
    category: 'Móvil',
    description:
      'Aplicación móvil en React Native enfocada en productividad en campo, sincronización y UX fluida.',
    challenge: 'Ofrecer una experiencia nativa consistente en Android e iOS desde una sola base de código.',
    impact: ['Multiplataforma iOS y Android', 'Notificaciones push', 'Diseño ergonómico'],
    image: '/proyectos_img/movil.png',
    tags: ['React Native', 'Móvil', 'App'],
  },
];

const CATEGORIES = ['Todos', 'Dashboard', 'E-commerce', 'E-learning', 'Reservas', 'Web', 'Móvil'] as const;

const ProjectsSection: React.FC<ProjectsSectionProps> = ({ fullDisplay = false }) => {
  const [activeCategory, setActiveCategory] = useState<string>('Todos');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects =
    activeCategory === 'Todos'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {fullDisplay ? 'Portafolio Interactivo de ' : 'Proyectos Destacados de '}
            <span className="text-gradient">Asenting</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Filtra por categoría y haz clic en cualquier proyecto para explorar los detalles y resultados.
          </p>
        </div>

        {/* Interactive Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10" role="tablist" aria-label="Filtrar proyectos por categoría">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium transition-all border',
                  isActive
                    ? 'bg-primary text-white border-primary shadow-md shadow-primary/25'
                    : 'bg-card text-gray-300 border-white/10 hover:border-primary/40 hover:text-white'
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Ver detalles de ${project.title}`}
              className="group relative overflow-hidden rounded-xl border border-white/10 dark-card transition-all duration-300 hover:border-primary/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <div className="aspect-video overflow-hidden relative bg-[#0c1220]">
                <img
                  src={project.image}
                  alt={`${project.title} - Proyecto desarrollado por Asenting`}
                  loading="lazy"
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-end p-4">
                  <span className="inline-flex items-center gap-1 text-xs font-medium bg-primary text-white px-3 py-1.5 rounded-full">
                    Ver caso <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-primary/15 text-primary px-2.5 py-0.5 rounded-full border border-primary/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-lg font-bold mb-1.5 text-white group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-300 line-clamp-2">{project.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Case Study Modal */}
      <Dialog open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
        <DialogContent className="bg-card border-white/10 text-white max-w-2xl">
          {selectedProject && (
            <>
              <DialogHeader>
                <div className="flex flex-wrap gap-2 mb-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-primary/20 text-primary px-2.5 py-0.5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <DialogTitle className="text-2xl font-bold">{selectedProject.title}</DialogTitle>
                <DialogDescription className="text-gray-300 text-base">
                  {selectedProject.description}
                </DialogDescription>
              </DialogHeader>

              <div className="rounded-lg overflow-hidden bg-[#0c1220] border border-white/10 my-2">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full max-h-64 object-contain"
                />
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-primary uppercase tracking-wide mb-1">
                    Reto & Solución
                  </h4>
                  <p className="text-sm text-gray-300">{selectedProject.challenge}</p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-primary uppercase tracking-wide mb-2">
                    Resultados Clave
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {selectedProject.impact.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs bg-white/5 border border-white/10 rounded-lg p-2.5 text-gray-200"
                      >
                        <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap justify-end gap-3 pt-2">
                  <Button
                    variant="outline"
                    onClick={() => setSelectedProject(null)}
                    className="border-white/20 text-gray-200 hover:bg-white/10"
                  >
                    Cerrar
                  </Button>
                  <Button
                    onClick={() => {
                      const url = buildWhatsAppUrl(
                        `Hola Asenting, vi el proyecto "${selectedProject.title}" en su portafolio y quiero cotizar algo similar.`
                      );
                      window.open(url, '_blank', 'noopener,noreferrer');
                    }}
                    className="bg-primary hover:bg-primary/85 text-white"
                  >
                    <MessageCircle className="mr-2 h-4 w-4" />
                    Quiero un proyecto similar
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ProjectsSection;
