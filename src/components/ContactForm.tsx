import React, { useState, useEffect } from 'react';
import { MessageSquare, Phone, Mail, MapPin, CheckCircle2, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { ContactFormData } from '../types';
import { motion } from 'motion/react';

interface ContactFormProps {
  initialService?: string;
}

export const ContactForm: React.FC<ContactFormProps> = ({ initialService }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    phone: '',
    email: '',
    service: initialService || 'Desarrollo Web Institucional',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 }
    });

    const whatsappText = `Hola Studio Web! 👋
Quiero consultar por un proyecto web:

👤 Nombre: ${formData.name}
📱 Teléfono / WhatsApp: ${formData.phone}
📧 Email: ${formData.email || 'No especificado'}
🚀 Servicio: ${formData.service}
📝 Mensaje / Idea: ${formData.message || 'Sin mensaje adicional'}`;

    const encoded = encodeURIComponent(whatsappText);
    const targetUrl = `https://wa.me/5493815755909?text=${encoded}`;

    setSubmitted(true);
    window.open(targetUrl, '_blank');
  };

  return (
    <section id="contacto" className="py-24 relative border-t border-white/10">
      
      {/* Background Glows */}
      <div className="absolute top-1/2 left-10 w-80 h-80 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-blue-400 text-xs font-bold uppercase tracking-widest mb-4 backdrop-blur-md">
            <MessageSquare className="w-3.5 h-3.5 fill-current" />
            Contacto Directo WhatsApp
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            ¿Iniciamos tu proyecto?{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              Hablemos Hoy
            </span>
          </h2>
          <p className="mt-4 text-gray-400 text-base leading-relaxed italic">
            Atención personalizada por WhatsApp.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Info Card (Left Column) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[32px] shadow-2xl space-y-6">
              <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <span>Studio Web</span>
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Atención personalizada y asesoramiento técnico directo con nuestro equipo en Tucumán, Argentina.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-gray-500 block">WhatsApp Directo</span>
                    <a
                      href="https://wa.me/5493815755909"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-white hover:text-blue-400 transition-colors"
                    >
                      Enviar WhatsApp
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-gray-500 block">Correo Electrónico</span>
                    <a
                      href="mailto:studiowebcoredigital@gmail.com"
                      className="text-sm font-bold text-white hover:text-purple-400 transition-colors"
                    >
                      studiowebcoredigital@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-gray-500 block">Ubicación</span>
                    <span className="text-sm font-bold text-white">
                      Tucumán, Argentina
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                <span className="text-xs text-gray-500">Respuesta Inmediata</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">Disponible Ahora</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Container (Right Column) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="lg:col-span-7 bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[32px] shadow-2xl relative"
          >
            
            {submitted ? (
              <div className="p-8 text-center space-y-4 animate-in fade-in duration-300">
                <div className="w-16 h-16 rounded-full bg-blue-500/20 border border-blue-500/40 text-blue-400 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white">¡Mensaje listo para enviar!</h3>
                <p className="text-sm text-gray-300 max-w-md mx-auto">
                  Se abrió la pestaña de WhatsApp para enviar tu consulta.
                </p>
                <div className="pt-4 flex justify-center gap-3">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 rounded-full text-xs font-medium text-white bg-white/5 border border-white/10 hover:bg-white/10"
                  >
                    Enviar otro mensaje
                  </button>
                  <a
                    href={`https://wa.me/5493815755909?text=${encodeURIComponent(
                      `Hola Studio Web! Soy ${formData.name}, quiero consultar por un proyecto.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg shadow-blue-500/20"
                  >
                    Abrir WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-1 block">
                      Tu Nombre *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Ej. Juan Pérez"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-1 block">
                      WhatsApp / Teléfono *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Ej. +54 381 575-5909"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-1 block">
                      Email de contacto
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="juan@ejemplo.com"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-1 block">
                      Servicio Requerido
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors cursor-pointer"
                    >
                      <option value="Desarrollo Web Institucional" className="bg-slate-900 text-white">Desarrollo Web Institucional</option>
                      <option value="Tiendas Online & E-Commerce" className="bg-slate-900 text-white">Tiendas Online & E-Commerce</option>
                      <option value="Sistemas & Gestión Web" className="bg-slate-900 text-white">Sistemas & Gestión Web</option>
                      <option value="Plataformas de Servicios" className="bg-slate-900 text-white">Plataformas de Servicios</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-1 block">
                    Tu Mensaje / Idea
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Cuéntanos sobre tu idea..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white resize-none focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2 group mt-2 cursor-pointer"
                >
                  <span>Enviar por WhatsApp</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            )}

          </motion.div>

        </div>

      </div>
    </section>
  );
};
