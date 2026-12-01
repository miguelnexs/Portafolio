import React, { useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { buildWhatsAppUrl } from '@/lib/brand';
import { Calculator, Check, MessageCircle, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PROJECT_TYPES = [
  { id: 'web', label: 'Sitio Web / Landing', basePrice: 900000, baseWeeks: 2, desc: 'Presencia corporativa rápida y optimizada para SEO.' },
  { id: 'ecommerce', label: 'Tienda Virtual', basePrice: 1900000, baseWeeks: 4, desc: 'Catálogo, carrito, pagos online y panel de pedidos.' },
  { id: 'webapp', label: 'App Web a Medida', basePrice: 3200000, baseWeeks: 6, desc: 'Sistema empresarial, dashboard o SaaS escalable.' },
  { id: 'mobile', label: 'App Móvil', basePrice: 3800000, baseWeeks: 7, desc: 'iOS y Android con experiencia nativa en React Native.' },
] as const;

const ADDONS = [
  { id: 'seo', label: 'SEO Técnico Avanzado + Schema', price: 350000, weeks: 1 },
  { id: 'payments', label: 'Pasarela de Pagos', price: 450000, weeks: 1 },
  { id: 'admin', label: 'Panel Administrativo', price: 600000, weeks: 1 },
  { id: 'ai', label: 'Integración IA / WhatsApp API', price: 750000, weeks: 1 },
  { id: 'i18n', label: 'Multilenguaje (ES / EN)', price: 300000, weeks: 1 },
] as const;

const formatCOP = (value: number) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(value);

const ProjectEstimator: React.FC = () => {
  const navigate = useNavigate();
  const [typeId, setTypeId] = useState<(typeof PROJECT_TYPES)[number]['id']>('web');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['seo']);
  const [urgency, setUrgency] = useState<number[]>([1]); // 0 = Flexible, 1 = Estándar, 2 = Express

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimate = useMemo(() => {
    const project = PROJECT_TYPES.find((p) => p.id === typeId) ?? PROJECT_TYPES[0];
    const addonsList = ADDONS.filter((a) => selectedAddons.includes(a.id));
    const addonsPrice = addonsList.reduce((acc, a) => acc + a.price, 0);
    const addonsWeeks = Math.ceil(addonsList.reduce((acc, a) => acc + a.weeks, 0) * 0.6);

    const urgencyMultiplier = urgency[0] === 2 ? 1.2 : urgency[0] === 0 ? 0.92 : 1;
    const minPrice = Math.round((project.basePrice + addonsPrice) * urgencyMultiplier / 50000) * 50000;
    const maxPrice = Math.round((minPrice * 1.25) / 50000) * 50000;
    const totalWeeks = Math.max(
      2,
      urgency[0] === 2
        ? Math.max(2, project.baseWeeks + addonsWeeks - 1)
        : project.baseWeeks + addonsWeeks
    );

    return { project, addonsList, minPrice, maxPrice, totalWeeks };
  }, [typeId, selectedAddons, urgency]);

  const urgencyLabel = urgency[0] === 0 ? 'Flexible' : urgency[0] === 1 ? 'Estándar' : 'Express';

  const summaryText = `Hola Asenting, usé su cotizador interactivo:\n• Proyecto: ${estimate.project.label}\n• Extras: ${
    estimate.addonsList.length > 0 ? estimate.addonsList.map((a) => a.label).join(', ') : 'Ninguno'
  }\n• Velocidad: ${urgencyLabel}\n• Estimado: ${formatCOP(estimate.minPrice)} - ${formatCOP(estimate.maxPrice)} (~${estimate.totalWeeks} semanas).`;

  return (
    <section id="cotizador" className="py-20 bg-card/60 border-y border-white/5 relative">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/15 border border-primary/30 text-xs font-medium text-primary mb-3">
            <Calculator className="h-3.5 w-3.5" />
            Cotizador Interactivo Asenting
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            Calcula tu proyecto en <span className="text-gradient">30 segundos</span>
          </h2>
          <p className="text-gray-300">
            Personaliza el tipo de software, módulos y prioridad para obtener un estimado inmediato.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Controls */}
          <div className="lg:col-span-2 space-y-8 dark-card rounded-2xl p-6 md:p-8 border border-white/10">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-3">
                1. ¿Qué quieres construir?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PROJECT_TYPES.map((item) => {
                  const active = item.id === typeId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTypeId(item.id)}
                      className={cn(
                        'p-4 rounded-xl border text-left transition-all',
                        active
                          ? 'bg-primary/15 border-primary ring-1 ring-primary/40'
                          : 'bg-background/60 border-white/10 hover:border-primary/40'
                      )}
                    >
                      <div className="font-semibold text-white">{item.label}</div>
                      <p className="text-xs text-gray-400 mt-1">{item.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-3">
                2. Módulos y funcionalidades extra
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {ADDONS.map((addon) => {
                  const active = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={cn(
                        'inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm border transition-all',
                        active
                          ? 'bg-primary text-white border-primary'
                          : 'bg-background/60 text-gray-300 border-white/10 hover:border-primary/40'
                      )}
                    >
                      {active && <Check className="h-3.5 w-3.5" />}
                      <span>{addon.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400">
                  3. Prioridad de entrega
                </h3>
                <span className="text-sm font-medium text-primary">{urgencyLabel}</span>
              </div>
              <Slider
                value={urgency}
                onValueChange={setUrgency}
                min={0}
                max={2}
                step={1}
                aria-label="Prioridad de entrega"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-2">
                <span>Flexible (-8%)</span>
                <span>Estándar</span>
                <span>Express (+20%)</span>
              </div>
            </div>
          </div>

          {/* Live Summary */}
          <div className="dark-card rounded-2xl p-6 md:p-8 border border-primary/40 bg-gradient-to-b from-[#151b30] to-[#0f1526] flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                Estimación en vivo
              </p>
              <div>
                <p className="text-sm text-gray-400">Inversión aproximada</p>
                <p className="text-2xl md:text-3xl font-bold text-white mt-1">
                  {formatCOP(estimate.minPrice)}
                </p>
                <p className="text-sm text-gray-400">hasta {formatCOP(estimate.maxPrice)} COP</p>
              </div>

              <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-sm space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-gray-400">Tipo:</span>
                  <span className="text-white font-medium">{estimate.project.label}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Entrega estimada:</span>
                  <span className="text-white font-medium">~{estimate.totalWeeks} semanas</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Extras:</span>
                  <span className="text-white font-medium">{estimate.addonsList.length}</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Button
                className="w-full bg-primary hover:bg-primary/85 text-white"
                onClick={() => window.open(buildWhatsAppUrl(summaryText), '_blank', 'noopener,noreferrer')}
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                Enviar por WhatsApp
              </Button>
              <Button
                variant="outline"
                className="w-full border-white/20 text-gray-200 hover:bg-white/10"
                onClick={() => navigate('/contact', { state: { prefill: summaryText } })}
              >
                <Send className="mr-2 h-4 w-4" />
                Enviar por formulario
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectEstimator;

