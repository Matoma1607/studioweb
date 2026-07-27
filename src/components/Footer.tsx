import React from 'react';
import { ArrowUp, MessageSquare } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black/40 border-t border-white/5 backdrop-blur-sm pt-16 pb-12 text-gray-400 text-xs relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/5">
          
          {/* Brand Col */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-extrabold tracking-tight uppercase text-white">
                STUDIO <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">WEB</span>
              </span>
            </div>

            <p className="text-gray-400 text-xs leading-relaxed max-w-sm italic">
              Transformamos visiones en experiencias interactivas de alto impacto. Desarrollo web profesional, portales e-commerce y sistemas a medida en Tucumán, Argentina.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://wa.me/5493815755909"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white text-xs font-bold hover:bg-white/10 transition-colors flex items-center gap-2"
              >
                <MessageSquare className="w-3.5 h-3.5 fill-current text-blue-400" />
                <span>Contacto por WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-6 space-y-3">
            <h4 className="font-bold text-white text-[10px] uppercase tracking-widest">Navegación</h4>
            <ul className="space-y-2">
              <li><a href="#inicio" className="hover:text-white transition-colors">Inicio</a></li>
              <li><a href="#portafolio" className="hover:text-white transition-colors">Trabajos Realizados</a></li>
              <li><a href="#proceso" className="hover:text-white transition-colors">Proceso de Trabajo</a></li>
              <li><a href="#contacto" className="hover:text-white transition-colors">Contacto</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-[10px] uppercase tracking-[0.2em] text-center sm:text-left">
            © {new Date().getFullYear()} Studio Web — Tucumán, AR
          </p>

          <button
            onClick={scrollToTop}
            className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 transition-all flex items-center gap-1.5 text-xs"
          >
            <span>Volver arriba</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
