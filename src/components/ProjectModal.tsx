import React, { useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import type { Project } from '../data/portfolioData';
import { GithubIcon } from './SocialIcons';
import {
  X,
  CheckCircle2,
  ExternalLink,
  Info,
  Code,
  Gamepad2,
  Globe
} from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const { theme } = useTheme();

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const isGame = project.projectType === 'web-game';
  const hasDemo = Boolean(project.demoUrl && project.demoUrl.trim() !== '');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div
        className={`relative w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl z-10 border transition-all duration-300 max-h-[90vh] flex flex-col ${
          theme === 'dark'
            ? 'bg-[#0a1128] border-blue-900/40 text-slate-100 shadow-blue-950/50'
            : 'bg-white border-slate-200 text-slate-800'
        }`}
      >
        {/* Top Accent Bar */}
        <div className={`h-1.5 w-full shrink-0 bg-gradient-to-r ${project.accentColor || 'from-blue-600 to-cyan-500'}`} />

        <div className="p-6 sm:p-8 overflow-y-auto relative">
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Detail Proyek"
            className={`absolute top-6 right-6 p-2 rounded-xl transition-colors border cursor-pointer z-20 ${
              theme === 'dark'
                ? 'bg-slate-900 text-slate-400 hover:text-white border-slate-800 hover:bg-slate-800'
                : 'bg-slate-100 text-slate-500 hover:text-slate-800 border-slate-200 hover:bg-slate-200'
            }`}
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header Tags */}
          <div className="flex flex-wrap items-center gap-2 mb-3 pr-12">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
              isGame
                ? theme === 'dark'
                  ? 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30'
                  : 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200'
                : theme === 'dark'
                ? 'bg-blue-500/20 text-blue-400 border-blue-500/30'
                : 'bg-blue-50 text-blue-700 border-blue-200'
            }`}>
              {isGame ? <Gamepad2 className="w-3.5 h-3.5" /> : <Globe className="w-3.5 h-3.5" />}
              <span>{project.category}</span>
            </span>

            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${
              hasDemo
                ? theme === 'dark'
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                  : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : theme === 'dark'
                ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20'
                : 'bg-cyan-50 text-cyan-700 border-cyan-200'
            }`}>
              {hasDemo && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
              <span>{project.statusBadge}</span>
            </span>
          </div>

          {/* Title */}
          <h3
            id="project-modal-title"
            className={`text-2xl sm:text-3xl font-extrabold tracking-tight mb-5 pr-10 ${
              theme === 'dark' ? 'text-white' : 'text-slate-900'
            }`}
          >
            {project.title}
          </h3>

          {/* Screenshot Banner inside Modal (when available) */}
          {project.imageBanner && (
            <div className={`mb-6 rounded-2xl overflow-hidden border ${
              theme === 'dark' ? 'border-slate-800 bg-slate-950' : 'border-slate-200 bg-slate-100'
            }`}>
              <img
                src={project.imageBanner}
                alt={`Preview ${project.title}`}
                className="w-full aspect-[16/9] object-cover"
              />
            </div>
          )}

          {/* Full Narrative Description */}
          <div className={`p-4 rounded-2xl mb-6 border ${
            theme === 'dark' ? 'bg-slate-900/60 border-slate-800/80' : 'bg-slate-50 border-slate-200'
          }`}>
            <p className="text-sm sm:text-base leading-relaxed">
              {project.fullDescription}
            </p>
          </div>

          {/* Honest Status Note */}
          {project.statusNote && (
            <div className={`p-4 rounded-2xl mb-6 border flex items-start gap-3 ${
              hasDemo
                ? theme === 'dark'
                  ? 'bg-emerald-950/30 border-emerald-800/40 text-emerald-200'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : theme === 'dark'
                ? 'bg-blue-950/30 border-blue-800/40 text-blue-200'
                : 'bg-blue-50 border-blue-200 text-blue-800'
            }`}>
              <Info className={`w-5 h-5 shrink-0 mt-0.5 ${
                hasDemo ? 'text-emerald-400' : 'text-blue-400'
              }`} />
              <div className="text-xs sm:text-sm leading-relaxed">
                <strong className="block mb-0.5">Keterangan Status Proyek:</strong>
                {project.statusNote}
              </div>
            </div>
          )}

          {/* Key Features */}
          <div className="mb-6">
            <h4 className={`text-sm font-semibold uppercase tracking-wider mb-3 flex items-center gap-2 ${
              theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
            }`}>
              <CheckCircle2 className="w-4 h-4 text-blue-500" />
              <span>{isGame ? 'Keunggulan & Gameplay:' : 'Fitur & Modul Utama:'}</span>
            </h4>
            <ul className="grid grid-cols-1 gap-2.5">
              {project.features.map((feature, fIdx) => (
                <li
                  key={fIdx}
                  className={`flex items-start gap-3 p-3 rounded-xl text-xs sm:text-sm border ${
                    theme === 'dark'
                      ? 'bg-slate-950/40 border-slate-800/70 text-slate-300'
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                    isGame ? 'bg-fuchsia-500' : 'bg-blue-500'
                  }`} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack Pills */}
          <div className="mb-8">
            <h4 className={`text-sm font-semibold uppercase tracking-wider mb-3 flex items-center gap-2 ${
              theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
            }`}>
              <Code className="w-4 h-4 text-blue-500" />
              <span>Teknologi yang Digunakan:</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, tIdx) => (
                <span
                  key={tIdx}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium border ${
                    theme === 'dark'
                      ? 'bg-blue-950/40 border-blue-800/50 text-blue-300'
                      : 'bg-blue-50 border-blue-200 text-blue-700'
                  }`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons in Modal */}
          <div className={`flex flex-wrap items-center justify-between gap-3 pt-4 border-t ${
            theme === 'dark' ? 'border-slate-800' : 'border-slate-200'
          }`}>
            <div className="flex flex-wrap items-center gap-3">
              {/* GitHub Button - ONLY if URL is populated */}
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-slate-800 hover:bg-slate-700 text-white transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>Lihat Repository GitHub</span>
                </a>
              ) : null}

              {/* Live Demo / Play Game Button - ONLY if URL is populated */}
              {hasDemo ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors shadow-md shadow-emerald-600/20"
                >
                  {isGame ? (
                    <Gamepad2 className="w-4 h-4" />
                  ) : (
                    <ExternalLink className="w-4 h-4" />
                  )}
                  <span>{project.demoLabel || 'Live Demo'}</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
              ) : null}
            </div>

            <button
              type="button"
              onClick={onClose}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium border transition-colors cursor-pointer ${
                theme === 'dark'
                  ? 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
