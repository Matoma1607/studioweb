import React, { useState } from 'react';
import { X, ExternalLink, Monitor, Smartphone, MessageSquare } from 'lucide-react';
import { PortfolioProject } from '../types';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'mobile'>('desktop');

  if (!project) return null;

  const handleConsultProject = () => {
    const text = encodeURIComponent(
      `Hola Studio Web! 👋 Vi el proyecto "${project.title}" en su portafolio y me gustaría desarrollar un sitio similar.`
    );
    window.open(`https://wa.me/5493815755909?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-neutral-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        
        {/* Top Header */}
        <div className="p-4 sm:p-6 bg-black/60 border-b border-white/10 flex items-center justify-between">
          <div>
            <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[10px] font-bold uppercase tracking-widest">
              {project.categoryLabel}
            </span>
            <h3 className="text-lg sm:text-2xl font-bold text-white mt-1">{project.title}</h3>
            {project.subtitle && <p className="text-xs text-gray-400 font-mono mt-0.5">{project.subtitle}</p>}
          </div>

          <div className="flex items-center gap-2">
            {/* Device Switcher */}
            <div className="hidden sm:flex items-center bg-white/5 p-1 rounded-xl border border-white/10">
              <button
                onClick={() => setDeviceMode('desktop')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  deviceMode === 'desktop'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                <span>Desktop</span>
              </button>
              <button
                onClick={() => setDeviceMode('mobile')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  deviceMode === 'mobile'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Móvil</span>
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-white rounded-xl bg-white/5 border border-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scroll Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6">
          
          {/* Device Preview */}
          <div className="bg-black/60 p-4 rounded-2xl border border-white/10 flex justify-center items-center relative overflow-hidden min-h-[260px] sm:min-h-[340px]">
            {deviceMode === 'desktop' ? (
              <div className="w-full max-w-3xl rounded-xl border border-white/10 overflow-hidden bg-neutral-900 shadow-2xl transition-all duration-300">
                <div className="bg-black/80 px-4 py-2 border-b border-white/10 flex items-center justify-between text-xs text-gray-400 font-mono">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
                  </div>
                  <div className="truncate max-w-xs px-3 py-0.5 bg-neutral-800 rounded text-[11px] text-blue-300">
                    {project.liveUrl}
                  </div>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white flex items-center gap-1 text-[11px] text-blue-400 font-bold"
                  >
                    <span>Abrir Sitio</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-56 sm:h-72 object-cover"
                />
              </div>
            ) : (
              <div className="w-64 rounded-[32px] border-4 border-neutral-700 overflow-hidden bg-neutral-900 shadow-2xl transition-all duration-300 relative">
                <div className="bg-black pt-2 pb-1 text-center text-[10px] text-gray-400 font-mono border-b border-white/10">
                  <div className="w-12 h-1 bg-neutral-600 rounded-full mx-auto mb-1" />
                  9:41 AM
                </div>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-80 object-cover"
                />
              </div>
            )}
          </div>

          {/* Description */}
          <div className="p-4 bg-white/5 rounded-xl border border-white/10">
            <h4 className="font-bold text-white uppercase text-xs tracking-wider mb-2">Descripción del Trabajo</h4>
            <p className="text-gray-300 text-sm leading-relaxed">{project.description}</p>
          </div>

        </div>

        {/* Modal Footer CTA */}
        <div className="p-4 sm:p-6 bg-black/60 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-6 py-3 rounded-xl text-xs font-bold text-white bg-white/10 border border-white/20 hover:bg-white/20 transition-all flex items-center justify-center gap-2"
          >
            <ExternalLink className="w-4 h-4 text-blue-400" />
            <span>Visitar Sitio Web ({project.liveUrl})</span>
          </a>

          <button
            onClick={handleConsultProject}
            className="w-full sm:w-auto px-6 py-3 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-4 h-4 fill-current" />
            <span>Consultar por WhatsApp</span>
          </button>
        </div>

      </div>
    </div>
  );
};
