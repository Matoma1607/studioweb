import React from 'react';
import { X, CheckCircle, ArrowRight, Clock, Tag, MessageSquare, Sparkles } from 'lucide-react';
import { ServiceItem } from '../types';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onSelectServiceForContact: (serviceTitle: string) => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({
  service,
  onClose,
  onSelectServiceForContact,
}) => {
  if (!service) return null;

  const handleConsultWhatsApp = () => {
    const text = encodeURIComponent(
      `Hola Core Digital Studio! 👋 Me interesa contratar el servicio de "${service.title}". ¿Podrían darme más detalles?`
    );
    window.open(`https://wa.me/5493815755909?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-6 bg-slate-950/80 border-b border-slate-800 flex items-start justify-between">
          <div>
            {service.badge && (
              <span className="inline-block px-2.5 py-1 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[10px] font-bold uppercase tracking-wider mb-2">
                {service.badge}
              </span>
            )}
            <h3 className="text-xl sm:text-2xl font-bold text-white">{service.title}</h3>
            <div className="flex items-center gap-4 text-xs text-slate-400 mt-2">
              <span className="flex items-center gap-1 font-mono text-cyan-400">
                <Tag className="w-3.5 h-3.5" />
                Desde {service.priceStart}
              </span>
              <span className="flex items-center gap-1 font-mono text-slate-300">
                <Clock className="w-3.5 h-3.5" />
                Plazo: {service.deliveryTime}
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg bg-slate-900 border border-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-300 text-sm leading-relaxed">
          <p className="text-slate-200 text-base">{service.fullDesc}</p>

          {/* Features */}
          <div>
            <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-3 text-cyan-400">
              ¿Qué incluye este servicio?
            </h4>
            <div className="space-y-2.5">
              {service.features.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-slate-200">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Deliverables */}
          <div>
            <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-3 text-indigo-400">
              Entregables
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {service.deliverables.map((deliv, idx) => (
                <div key={idx} className="p-2.5 bg-slate-950/60 rounded-xl border border-slate-800/80 text-xs text-slate-300">
                  ⚡ {deliv}
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="font-bold text-slate-400 text-xs uppercase tracking-wider mb-2">
              Tecnologías Utilizadas
            </h4>
            <div className="flex flex-wrap gap-2">
              {service.techStack.map((tech, idx) => (
                <span key={idx} className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 text-xs font-mono">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-6 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row items-center gap-3 justify-end">
          <button
            onClick={() => {
              onClose();
              onSelectServiceForContact(service.title);
            }}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-200 bg-slate-900 border border-slate-700 hover:border-indigo-500 hover:bg-slate-800 transition-colors"
          >
            Llenar Formulario Web
          </button>

          <button
            onClick={handleConsultWhatsApp}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 transition-all shadow-md shadow-emerald-500/20 flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-4 h-4 fill-current" />
            <span>Pedir por WhatsApp (+5493815755909)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
