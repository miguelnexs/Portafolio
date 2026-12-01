import React, { useEffect, useMemo, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Calculator, Check, Copy, Pause, Play, Rocket, RotateCcw, Sparkles, Terminal } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';

type TabKey = 'arquitectura' | 'cloud' | 'seo';

const TAB_ORDER: TabKey[] = ['arquitectura', 'cloud', 'seo'];

const CODE_TABS: Record<
  TabKey,
  {
    label: string;
    file: string;
    code: string;
    output: string[];
  }
> = {
  arquitectura: {
    label: 'Arquitectura',
    file: 'asenting.app.ts',
    code: `// Asenting — Ingeniería de Software Escalable
class AsentingStudio {
  stack = ['React 18', 'TypeScript', 'Node.js', 'PostgreSQL'];
  metodologia = ['Scrum', 'Clean Code', 'CI/CD'];

  construirProyecto(cliente: string) {
    return {
      marca: 'Asenting',
      ux: 'Interactiva + Responsive',
      seguridad: 'OWASP + TLS 1.3',
      estado: \`Listo para escalar con \${cliente}\`,
    };
  }
}`,
    output: [
      '✓ TypeScript strict check: 0 errores',
      '✓ Bundle optimizado: 98/100 Performance',
      '✓ Deploy en producción listo en 1.4s',
    ],
  },
  cloud: {
    label: 'API & Cloud',
    file: 'pipeline.ci.ts',
    code: `// Asenting — APIs & Infraestructura Cloud-Native
export async function desplegarAPI() {
  const cluster = { region: 'us-east-1', autoscaling: true };
  return {
    protocolo: 'REST + GraphQL',
    latencia: '38ms p95',
    disponibilidad: '99.95% SLA',
    cluster,
  };
}`,
    output: [
      '✓ Contenedores Docker verificados',
      '✓ Latencia API global: 38ms p95',
      '✓ Auto-scaling activo · SLA 99.95%',
    ],
  },
  seo: {
    label: 'SEO Técnico',
    file: 'seo.schema.ts',
    code: `// Asenting — SEO Técnico & Datos Estructurados
export const seoConfig = {
  brand: 'Asenting',
  ogImage: '/og-asenting.png',
  schema: ['Organization', 'WebSite', 'FAQPage'],
  coreWebVitals: { LCP: '1.1s', CLS: '0.01', INP: '45ms' },
  indexacion: 'Sitemap XML + Canonical dinámico',
};`,
    output: [
      '✓ Open Graph & Twitter Card validados (/og-asenting.png)',
      '✓ JSON-LD Organization + FAQPage detectados',
      '✓ Core Web Vitals en verde · SEO Score 100/100',
    ],
  },
};

const PHRASES = [
  'Desarrollo Full Stack con React & Node.js',
  'Experiencias Web Interactivas que Convierten',
  'Arquitectura Cloud, APIs & Microservicios',
  'SEO Técnico & Core Web Vitals al 100%',
];

const KEYWORDS = new Set([
  'class', 'export', 'async', 'function', 'const', 'return', 'true', 'false', 'string',
]);

function highlightLine(line: string): React.ReactNode[] {
  const trimmed = line.trimStart();
  if (trimmed.startsWith('//')) {
    return [<span key="comment" className="text-slate-500 italic">{line}</span>];
  }

  const tokens = line.split(/(`[^`]*`|'[^']*'|\b[A-Za-z_]\w*\b)/g);
  return tokens.map((token, idx) => {
    if (!token) return null;
    if ((token.startsWith("'") && token.endsWith("'")) || (token.startsWith('`') && token.endsWith('`'))) {
      return <span key={idx} className="text-emerald-300">{token}</span>;
    }
    if (KEYWORDS.has(token)) {
      return <span key={idx} className="text-violet-400 font-medium">{token}</span>;
    }
    if (/^[A-Z][A-Za-z0-9]*$/.test(token)) {
      return <span key={idx} className="text-cyan-300">{token}</span>;
    }
    return <span key={idx} className="text-slate-200">{token}</span>;
  });
}

const HeroSection: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabKey>('arquitectura');
  const [charIndex, setCharIndex] = useState(0);
  const [isErasing, setIsErasing] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [copied, setCopied] = useState(false);
  const [runStep, setRunStep] = useState<number>(3);
  const [isRunning, setIsRunning] = useState(false);

  // Subtitle typewriter state
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [phraseChars, setPhraseChars] = useState(0);
  const [phraseErasing, setPhraseErasing] = useState(false);

  const currentTab = CODE_TABS[activeTab];
  const fullCode = currentTab.code;

  // Code typewriter animation (types smoothly, pauses, erases, and cycles tabs)
  useEffect(() => {
    if (isPaused) return;

    let timer: number;
    if (!isErasing) {
      if (charIndex < fullCode.length) {
        const nextChar = fullCode[charIndex];
        const delay = nextChar === '\n' ? 75 : 22;
        timer = window.setTimeout(() => setCharIndex((c) => c + 1), delay);
      } else {
        timer = window.setTimeout(() => setIsErasing(true), 3200);
      }
    } else {
      if (charIndex > 0) {
        timer = window.setTimeout(() => setCharIndex((c) => Math.max(0, c - 3)), 14);
      } else {
        setIsErasing(false);
        setActiveTab((prev) => {
          const next = TAB_ORDER[(TAB_ORDER.indexOf(prev) + 1) % TAB_ORDER.length];
          setRunStep(CODE_TABS[next].output.length);
          return next;
        });
      }
    }

    return () => clearTimeout(timer);
  }, [charIndex, isErasing, isPaused, fullCode]);

  // Subtitle phrase typewriter
  useEffect(() => {
    const phrase = PHRASES[phraseIdx];
    let timer: number;

    if (!phraseErasing) {
      if (phraseChars < phrase.length) {
        timer = window.setTimeout(() => setPhraseChars((c) => c + 1), 42);
      } else {
        timer = window.setTimeout(() => setPhraseErasing(true), 2200);
      }
    } else {
      if (phraseChars > 0) {
        timer = window.setTimeout(() => setPhraseChars((c) => c - 1), 22);
      } else {
        setPhraseErasing(false);
        setPhraseIdx((i) => (i + 1) % PHRASES.length);
      }
    }

    return () => clearTimeout(timer);
  }, [phraseChars, phraseErasing, phraseIdx]);

  const visibleCode = fullCode.slice(0, charIndex);
  const visibleLines = useMemo(() => visibleCode.split('\n'), [visibleCode]);
  const progressPct = Math.round((charIndex / fullCode.length) * 100);

  const handleTabChange = (tab: TabKey) => {
    setActiveTab(tab);
    setCharIndex(0);
    setIsErasing(false);
    setIsPaused(false);
    setRunStep(CODE_TABS[tab].output.length);
    setIsRunning(false);
  };

  const handleRestartTyping = () => {
    setCharIndex(0);
    setIsErasing(false);
    setIsPaused(false);
  };

  const handleRunDemo = () => {
    setCharIndex(fullCode.length);
    setIsErasing(false);
    setIsPaused(true);
    setIsRunning(true);
    setRunStep(0);
    const total = currentTab.output.length;
    for (let i = 1; i <= total; i++) {
      window.setTimeout(() => {
        setRunStep(i);
        if (i === total) setIsRunning(false);
      }, i * 320);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked in non-secure contexts
    }
  };

  const scrollToEstimator = () => {
    document.getElementById('cotizador')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen pt-20 grid-lines custom-gradient-bg relative overflow-hidden flex items-center">
      {/* Ambient glows */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-theme-purple/15 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-80 h-80 bg-theme-cyan/15 rounded-full blur-3xl animate-pulse-slow pointer-events-none" style={{ animationDelay: '1s' }} />

      <div className="container mx-auto px-4 py-14 md:py-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between w-full max-w-6xl mx-auto gap-12">
          {/* Left column */}
          <div className="w-full lg:w-1/2 space-y-6 animate-slide-up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/15 border border-primary/30 text-sm text-primary">
              <Sparkles className="h-4 w-4" />
              <span>Asenting · Ingeniería Web, Cloud & SEO</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              <span className="text-gradient">Asenting</span><br />
              Software que Impulsa<br />
              tu Crecimiento Digital
            </h1>

            <div className="min-h-[2.75rem] flex items-center">
              <div className="flex items-center text-lg md:text-xl text-gray-300">
                <span className="text-primary font-mono">{'{'}</span>
                <span className="text-white font-medium mx-2">
                  {PHRASES[phraseIdx].slice(0, phraseChars)}
                  <span className="inline-block w-[2px] h-5 bg-accent align-middle ml-0.5 animate-pulse" />
                </span>
                <span className="text-primary font-mono">{'}'}</span>
              </div>
            </div>

            <p className="text-gray-300 text-base md:text-lg leading-relaxed">
              En <strong className="text-white">Asenting</strong> diseñamos y construimos aplicaciones web interactivas, tiendas virtuales, APIs escalables y estrategias de SEO técnico que convierten visitas en clientes reales.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/85 text-white shadow-lg shadow-primary/25"
                onClick={scrollToEstimator}
              >
                <Calculator className="mr-2 h-5 w-5" />
                Cotizar proyecto ahora
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary/50 text-white hover:bg-primary/15"
                onClick={() => navigate('/projects')}
              >
                <Rocket className="mr-2 h-5 w-5 text-primary" />
                Ver proyectos
              </Button>
            </div>
          </div>

          {/* Right column: Interactive Typewriter Playground */}
          <div className="w-full lg:w-1/2 animate-slide-up delay-200">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-theme-cyan rounded-2xl blur-lg opacity-45 pointer-events-none" />
              <div className="relative dark-card rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
                {/* Window bar + interactive tabs */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-[#0c1220] border-b border-white/10">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
                    <span className="ml-2 text-xs font-mono text-gray-400 hidden sm:inline">
                      {currentTab.file}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg">
                    {TAB_ORDER.map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleTabChange(key)}
                        className={cn(
                          'px-2.5 py-1 rounded-md text-xs font-medium transition-all',
                          activeTab === key
                            ? 'bg-primary text-white shadow'
                            : 'text-gray-400 hover:text-white'
                        )}
                      >
                        {CODE_TABS[key].label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Typing progress line */}
                <div className="h-[2px] w-full bg-white/5 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-accent transition-[width] duration-100"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>

                {/* Live syntax-highlighted typewriter area */}
                <div className="p-4 min-h-[290px] max-h-[340px] overflow-auto">
                  <pre className="text-xs md:text-sm font-mono whitespace-pre-wrap text-left leading-relaxed border-0 bg-transparent p-0">
                    <code>
                      {visibleLines.map((line, lineIdx) => {
                        const isLast = lineIdx === visibleLines.length - 1;
                        return (
                          <div key={lineIdx} className="flex">
                            <span className="select-none w-7 shrink-0 text-right pr-3 text-slate-600">
                              {lineIdx + 1}
                            </span>
                            <span className="flex-1">
                              {highlightLine(line)}
                              {isLast && (
                                <span className="typing-cursor text-accent ml-0.5">▌</span>
                              )}
                            </span>
                          </div>
                        );
                      })}
                    </code>
                  </pre>
                </div>

                {/* Interactive toolbar */}
                <div className="px-4 py-2.5 bg-[#0c1220]/90 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs text-gray-400 font-mono">
                    <Terminal className="h-3.5 w-3.5 text-accent" />
                    <span>
                      {isRunning
                        ? 'Ejecutando...'
                        : isPaused
                          ? 'Escritura en pausa'
                          : isErasing
                            ? 'Cambiando módulo...'
                            : 'Escribiendo en vivo'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => setIsPaused((p) => !p)}
                      className="h-7 px-2 text-xs text-gray-300 hover:text-white"
                      aria-label={isPaused ? 'Reanudar escritura' : 'Pausar escritura'}
                    >
                      {isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={handleRestartTyping}
                      className="h-7 px-2 text-xs text-gray-300 hover:text-white"
                      aria-label="Reiniciar escritura"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={handleCopy}
                      className="h-7 px-2.5 text-xs text-gray-300 hover:text-white"
                    >
                      {copied ? <Check className="h-3.5 w-3.5 mr-1 text-emerald-400" /> : <Copy className="h-3.5 w-3.5 mr-1" />}
                      {copied ? 'Copiado' : 'Copiar'}
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      onClick={handleRunDemo}
                      disabled={isRunning}
                      className="h-7 px-3 text-xs bg-primary hover:bg-primary/85 text-white"
                    >
                      <Play className="h-3 w-3 mr-1" />
                      Probar
                    </Button>
                  </div>
                </div>

                {/* Live output */}
                <div className="px-4 py-3 bg-[#090d18] border-t border-white/5 font-mono text-xs space-y-1 min-h-[76px]">
                  {currentTab.output.slice(0, runStep).map((line, idx) => (
                    <div key={idx} className="text-emerald-400 animate-fade-in">
                      {line}
                    </div>
                  ))}
                  {isRunning && (
                    <div className="text-primary animate-pulse">▸ Procesando entorno Asenting...</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
