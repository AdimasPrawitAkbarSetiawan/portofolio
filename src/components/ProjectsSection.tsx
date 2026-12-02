import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { portfolioData } from '../data/portfolioData';
import type { Project } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import { GithubIcon } from './SocialIcons';
import {
  ArrowUpRight,
  CheckCircle,
  ExternalLink,
  Gamepad2,
  Globe,
  Layers,
  Lock
} from 'lucide-react';

type ProjectFilter = 'all' | 'web-app' | 'web-game';

export const ProjectsSection: React.FC = () => {
  const { theme } = useTheme();
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');

  const webAppCount = projects.filter((p) => p.projectType === 'web-app').length;
  const webGameCount = projects.filter((p) => p.projectType === 'web-game').length;

  const filterTabs: { id: ProjectFilter; label: string; count: number }[] = [
    { id: 'all', label: 'Semua Proyek', count: projects.length },
    { id: 'web-app', label: 'Web Application', count: webAppCount },
    { id: 'web-game', label: 'Web Game', count: webGameCount },
  ];

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.projectType === activeFilter);

  return (
    <section
      id="projects"
      className={`py-20 md:py-28 relative border-t transition-colors ${
        theme === 'dark'
          ? 'bg-[#060b19] border-slate-800/60'
          : 'bg-white border-slate-200/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
            theme === 'dark' ? 'text-white' : 'text-slate-900'
          }`}>
            Proyek Pilihan
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mt-3 rounded-full" />
          <p className={`mt-4 text-base sm:text-lg leading-relaxed ${
            theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
          }`}>
            Kumpulan sistem informasi, company profile, dan web game interaktif yang telah dikembangkan serta dapat dicoba secara langsung.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 border cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white border-blue-500 shadow-md shadow-blue-500/25'
                    : theme === 'dark'
                    ? 'bg-slate-900/60 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {tab.id === 'all' && <Layers className="w-3.5 h-3.5" />}
                {tab.id === 'web-app' && <Globe className="w-3.5 h-3.5" />}
                {tab.id === 'web-game' && <Gamepad2 className="w-3.5 h-3.5" />}
                <span>{tab.label}</span>
                <span className={`px-1.5 py-0.5 rounded-md text-[11px] font-mono ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : theme === 'dark'
                    ? 'bg-slate-800 text-slate-400'
                    : 'bg-slate-100 text-slate-500'
                }`}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project: Project) => {
            const hasGithub = Boolean(project.githubUrl && project.githubUrl.trim() !== '');
            const hasDemo = Boolean(project.demoUrl && project.demoUrl.trim() !== '');
            const isGame = project.projectType === 'web-game';

            return (
              <div
                key={project.id}
                className={`group rounded-3xl overflow-hidden border transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5 ${
                  theme === 'dark'
                    ? 'bg-slate-900/70 border-slate-800/90 hover:border-blue-500/50 hover:bg-slate-900 shadow-xl shadow-black/20'
                    : 'bg-white border-slate-200 hover:border-blue-300 shadow-sm hover:shadow-xl hover:shadow-slate-200/70'
                }`}
              >
                {/* Visual Preview Banner */}
                {project.imageBanner ? (
                  <a
                    href={project.demoUrl || '#projects'}
                    target={hasDemo ? '_blank' : undefined}
                    rel={hasDemo ? 'noopener noreferrer' : undefined}
                    className={`relative block aspect-[16/9] w-full overflow-hidden border-b ${
                      theme === 'dark' ? 'border-slate-800 bg-slate-950' : 'border-slate-200 bg-slate-100'
                    }`}
                    title={hasDemo ? `Buka ${project.title}` : project.title}
                  >
                    <img
                      src={project.imageBanner}
                      alt={`Tampilan ${project.title}`}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                    {hasDemo && (
                      <div className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-950/80 text-emerald-300 border border-emerald-500/40 backdrop-blur-md shadow-md">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                        </span>
                        <span>{project.statusBadge}</span>
                      </div>
                    )}
                  </a>
                ) : (
                  <div
                    className={`relative aspect-[16/9] w-full overflow-hidden border-b flex flex-col justify-between p-5 sm:p-6 ${
                      theme === 'dark'
                        ? 'border-slate-800 bg-[#081229] bg-tech-grid-dark'
                        : 'border-slate-200 bg-slate-100/90 bg-tech-grid-light'
                    }`}
                  >
                    {/* Gradient Glow Accent */}
                    <div
                      className={`absolute -top-12 -right-12 w-48 h-48 rounded-full bg-gradient-to-br ${
                        project.accentColor || 'from-blue-600 to-indigo-600'
                      } opacity-20 blur-2xl pointer-events-none`}
                    />
                    <div
                      className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${
                        project.accentColor || 'from-blue-600 to-cyan-500'
                      }`}
                    />

                    {/* Top Privacy Pill */}
                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border ${
                        theme === 'dark'
                          ? 'bg-slate-900/90 border-slate-700/80 text-slate-300'
                          : 'bg-white/90 border-slate-300 text-slate-700'
                      }`}>
                        <Lock className="w-3 h-3 text-blue-500" />
                        <span>{project.privacyNote || 'Proyek Internal'}</span>
                      </span>
                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-medium border ${
                        theme === 'dark'
                          ? 'bg-blue-950/60 text-blue-300 border-blue-800/50'
                          : 'bg-blue-50 text-blue-700 border-blue-200'
                      }`}>
                        {project.statusBadge}
                      </span>
                    </div>

                    {/* Center Architectural Summary */}
                    <div className="relative z-10 my-auto py-2">
                      <p className={`text-[11px] font-mono uppercase tracking-wider mb-1 ${
                        theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
                      }`}>
                        Preview UI Terbatas (Privasi Perusahaan)
                      </p>
                      <p className={`text-base sm:text-lg font-bold leading-snug line-clamp-2 ${
                        theme === 'dark' ? 'text-white' : 'text-slate-900'
                      }`}>
                        {project.title}
                      </p>
                    </div>

                    {/* Bottom Visual Highlights */}
                    {project.visualHighlights && project.visualHighlights.length > 0 && (
                      <div className="relative z-10 flex flex-wrap gap-1.5">
                        {project.visualHighlights.map((item, idx) => (
                          <span
                            key={idx}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border ${
                              theme === 'dark'
                                ? 'bg-slate-900/85 border-slate-700/80 text-slate-300'
                                : 'bg-white/90 border-slate-200 text-slate-700'
                            }`}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow">
                  <div>
                    {/* Top Category Badge */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
                        isGame
                          ? theme === 'dark'
                            ? 'bg-fuchsia-500/10 text-fuchsia-300 border-fuchsia-500/25'
                            : 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200'
                          : theme === 'dark'
                          ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                          : 'bg-blue-50 text-blue-700 border-blue-200'
                      }`}>
                        {isGame ? (
                          <Gamepad2 className="w-3.5 h-3.5" />
                        ) : (
                          <Globe className="w-3.5 h-3.5" />
                        )}
                        <span>{project.category}</span>
                      </span>
                    </div>

                    {/* Project Title */}
                    <h3 className={`text-xl sm:text-2xl font-bold tracking-tight mb-3 group-hover:text-blue-500 transition-colors ${
                      theme === 'dark' ? 'text-white' : 'text-slate-900'
                    }`}>
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className={`text-sm leading-relaxed mb-6 ${
                      theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
                    }`}>
                      {project.description}
                    </p>

                    {/* Key Highlights Mini List */}
                    <div className="mb-6 space-y-1.5">
                      {project.features.slice(0, 3).map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2 text-xs">
                          <CheckCircle className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                            isGame ? 'text-fuchsia-500' : 'text-blue-500'
                          }`} />
                          <span className={theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}>
                            {feat}
                          </span>
                        </div>
                      ))}
                      {project.features.length > 3 && (
                        <p className="text-[11px] text-blue-500 font-medium pl-5">
                          +{project.features.length - 3} fitur fungsional lainnya
                        </p>
                      )}
                    </div>

                    {/* Tech stack tags */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className={`px-2.5 py-1 rounded-md text-xs font-mono border ${
                            theme === 'dark'
                              ? 'bg-slate-950/60 border-slate-800 text-slate-300'
                              : 'bg-slate-50 border-slate-200 text-slate-700'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Action Buttons */}
                  <div className={`pt-4 border-t flex flex-wrap items-center justify-between gap-2 ${
                    theme === 'dark' ? 'border-slate-800' : 'border-slate-200'
                  }`}>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors shadow-sm cursor-pointer"
                    >
                      <span>Detail Proyek</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    <div className="flex items-center gap-2">
                      {hasGithub && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`p-2 rounded-xl border text-sm font-medium transition-colors ${
                            theme === 'dark'
                              ? 'bg-slate-800 border-slate-700 text-slate-200 hover:text-white'
                              : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900'
                          }`}
                          title="Lihat Repository GitHub"
                        >
                          <GithubIcon className="w-4 h-4" />
                        </a>
                      )}

                      {hasDemo && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors shadow-sm shadow-emerald-600/20"
                          title={project.demoLabel || 'Buka Live Demo'}
                        >
                          {isGame ? (
                            <Gamepad2 className="w-4 h-4" />
                          ) : (
                            <ExternalLink className="w-3.5 h-3.5" />
                          )}
                          <span>{project.demoLabel || 'Live Demo'}</span>
                          <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Modal View */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
