import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { Check, Copy, Loader2, Mail, MapPin, Phone } from 'lucide-react';
import emailjs from 'emailjs-com';
import { BRAND } from '@/lib/brand';

interface ContactSectionProps {
  prefillMessage?: string;
}

const ContactSection: React.FC<ContactSectionProps> = ({ prefillMessage = '' }) => {
  const { toast } = useToast();
  const [isSending, setIsSending] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    setIsSending(true);
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID!,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID!,
        data,
        import.meta.env.VITE_EMAILJS_USER_ID!
      );
      toast({
        title: "Mensaje enviado",
        description: `Gracias por contactar a ${BRAND.name}. Te responderemos muy pronto.`,
      });
      form.reset();
    } catch {
      toast({
        title: "No se pudo enviar el mensaje",
        description: "Verifica tu conexión o escríbenos directamente por WhatsApp.",
        variant: "destructive",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-background relative">
      <div className="absolute top-0 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-theme-cyan/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Hablemos de tu <span className="text-gradient">Proyecto</span>
          </h2>
          <p className="text-gray-300">
            El equipo de {BRAND.name} está listo para ayudarte a convertir tus ideas en software escalable.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold">Información de Contacto</h3>

            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <Mail className="h-5 w-5 text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-gray-400">Email</p>
                  <div className="flex items-center gap-2">
                    <p className="text-white truncate">{BRAND.email}</p>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copiar correo electrónico"
                      className="text-gray-400 hover:text-primary transition-colors p-1"
                    >
                      {copiedEmail ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <Phone className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Teléfono / WhatsApp</p>
                  <p className="text-white">{BRAND.phoneDisplay}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Ubicación</p>
                  <p className="text-white">{BRAND.address}</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <h4 className="text-lg font-medium mb-4">Síguenos en</h4>
              <div className="flex space-x-4">
                <a href={BRAND.social.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-primary transition-colors">
                  <span className="sr-only">Facebook</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
                </a>
                <a href={BRAND.social.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-primary transition-colors">
                  <span className="sr-only">Instagram</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
                </a>
                <a href={BRAND.social.youtube} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-primary transition-colors">
                  <span className="sr-only">YouTube</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="24" viewBox="0 0 32 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="3" width="28" height="18" rx="5" ry="5" />
                    <polygon points="13 8 21 12 13 16 13 8" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-2xl p-8 border border-white/10">
            <h3 className="text-2xl font-semibold mb-6">Envíanos un mensaje</h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm text-gray-400">Nombre</label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Tu nombre"
                    required
                    className="bg-muted border-white/10 focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm text-gray-400">Email</label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="tu@email.com"
                    required
                    className="bg-muted border-white/10 focus:border-primary"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm text-gray-400">Asunto</label>
                <Input
                  id="subject"
                  name="subject"
                  defaultValue={prefillMessage ? 'Cotización desde el estimador Asenting' : ''}
                  placeholder="Asunto del mensaje"
                  required
                  className="bg-muted border-white/10 focus:border-primary"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm text-gray-400">Mensaje</label>
                <Textarea
                  id="message"
                  name="message"
                  defaultValue={prefillMessage}
                  placeholder="Cuéntanos sobre tu proyecto, objetivos o consulta..."
                  required
                  className="bg-muted border-white/10 focus:border-primary min-h-[130px]"
                />
              </div>

              <Button type="submit" disabled={isSending} className="w-full bg-primary hover:bg-primary/85 text-white">
                {isSending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  'Enviar mensaje'
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
