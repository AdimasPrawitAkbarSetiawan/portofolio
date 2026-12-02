import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { portfolioData } from '../data/portfolioData';
import type { ExperienceItem } from '../data/portfolioData';
import {
  Building2,
  Calendar,
  CheckCircle2,
  Briefcase,
  Package,
  Car,
  Users,
  Tv,
  Gamepad2,
  Info,
  Layers,
  Award,
  Flag
} from 'lucide-react';

type ExperienceFilter = 'all' | 'work' | 'organization';

export const ExperienceSection: React.FC = () => {
  const { theme } = useTheme();
  const { experiences } = portfolioData;
  const [activeTab, setActiveTab] = useState<ExperienceFilter>('all');

  const workExperiences = experiences.filter((exp) => exp.category === 'work');
  const orgExperiences = experiences.filter((exp) => exp.category === 'organization');

  const getExperienceIcon = (id: string, isHighlight?: boolean) => {
    const iconClass = isHighlight
      ? 'w-4 h-4 text-white'
      : theme === 'dark'
      ? 'w-4 h-4'
      : 'w-4 h-4';

    switch (id) {
      case 'pt-sketsa':
        return <Building2 className={`${iconClass} ${isHighlight ? '' : theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`} />;
      case 'dc-cakung':
        return <Package className={`${iconClass} ${isHighlight ? '' : theme === 'dark' ? 'text-amber-400' : 'text-amber-600'}`} />;
      case 'gojek':
        return <Car className={`${iconClass} ${isHighlight ? '' : theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'}`} />;
      case 'bem-pnc':
        return <Users className={`${iconClass} ${isHighlight ? '' : theme === 'dark' ? 'text-indigo-400' : 'text-indigo-600'}`} />;
      case 'bem-mor':
        return <Award className={`${iconClass} ${isHighlight ? '' : theme === 'dark' ? 'text-indigo-400' : 'text-indigo-600'}`} />;
      case 'bem-pkkmb':
        return <Flag className={`${iconClass} ${isHighlight ? '' : theme === 'dark' ? 'text-indigo-400' : 'text-indigo-600'}`} />;
      case 'host-etawaku':
        return <Tv className={`${iconClass} ${isHighlight ? '' : theme === 'dark' ? 'text-rose-400' : 'text-rose-600'}`} />;
      case 'usaha-efootball':
        return <Gamepad2 className={`${iconClass} ${isHighlight ? '' : theme === 'dark' ? 'text-cyan-400' : 'text-cyan-600'}`} />;
      default:
        return <Briefcase className={`${iconClass} ${isHighlight ? '' : theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`} />;
    }
  };

  const renderTimelineList = (items: ExperienceItem[], isOrgSection: boolean) => (
    <div
      className={`relative border-l-2 ml-4 md:ml-16 space-y-8 ${
        isOrgSection
          ? theme === 'dark' ? 'border-indigo-500/30' : 'border-indigo-200'
          : theme === 'dark' ? 'border-blue-500/30' : 'border-blue-200'
      }`}
    >
      {items.map((exp: ExperienceItem) => {
        const isHighlight = exp.highlight;

        return (
          <div key={exp.id} className="relative pl-6 sm:pl-8 group">
            {/* Timeline node icon */}
            <div
              className={`absolute -left-[17px] top-1.5 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-transform group-hover:scale-110 ${
                isHighlight
                  ? isOrgSection
                    ? 'bg-indigo-600 border-white dark:border-[#060b19] text-white shadow-md shadow-indigo-500/30'
                    : 'bg-blue-600 border-white dark:border-[#060b19] text-white shadow-md shadow-blue-500/30'
                  : theme === 'dark'
                  ? 'bg-slate-900 border-slate-700 text-blue-400'
                  : 'bg-white border-slate-300 text-blue-600 shadow-xs'
              }`}
            >
              {getExperienceIcon(exp.id, isHighlight)}
            </div>

            {/* Experience Card */}
            <div
              className={`p-6 sm:p-8 rounded-2xl border transition-all duration-300 ${
                isHighlight
                  ? isOrgSection
                    ? theme === 'dark'
                      ? 'bg-slate-900/80 border-indigo-500/40 shadow-lg shadow-black/20'
                      : 'bg-white border-indigo-200 shadow-md shadow-indigo-100/60'
                    : theme === 'dark'
                    ? 'bg-slate-900/80 border-blue-500/40 shadow-lg shadow-black/20'
                    : 'bg-white border-blue-200 shadow-md shadow-blue-100/60'
                  : theme === 'dark'
                  ? 'bg-slate-900/55 border-slate-800/90 hover:border-slate-700'
                  : 'bg-slate-50/70 border-slate-200 hover:border-slate-300 hover:bg-white shadow-xs'
              }`}
            >
              {/* Header Row: Position, Company, Period */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                        isHighlight
                          ? isOrgSection
                            ? theme === 'dark'
                              ? 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30'
                              : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                            : theme === 'dark'
                            ? 'bg-blue-500/15 text-blue-300 border-blue-500/30'
                            : 'bg-blue-50 text-blue-700 border-blue-200'
                          : theme === 'dark'
                          ? 'bg-slate-800 text-slate-300 border-slate-700'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      {exp.roleType}
                    </span>
                    {isHighlight && (
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                          isOrgSection
                            ? theme === 'dark'
                              ? 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30'
                              : 'bg-indigo-100/80 text-indigo-700 border-indigo-200'
                            : theme === 'dark'
                            ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                            : 'bg-amber-50 text-amber-700 border-amber-200'
                        }`}
                      >
                        {isOrgSection ? 'Aktif Berorganisasi' : 'Pengalaman Utama'}
                      </span>
                    )}
                  </div>

                  <h4
                    className={`text-xl font-bold tracking-tight ${
                      theme === 'dark' ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {exp.title}
                  </h4>

                  <div
                    className={`flex items-center gap-2 text-sm font-medium mt-0.5 ${
                      isOrgSection
                        ? theme === 'dark' ? 'text-indigo-400' : 'text-indigo-600'
                        : theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
                    }`}
                  >
                    {isOrgSection ? (
                      <Users className="w-4 h-4 shrink-0" />
                    ) : (
                      <Building2 className="w-4 h-4 shrink-0" />
                    )}
                    <span>{exp.company}</span>
                  </div>
                </div>

                {/* Period badge */}
                <div
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono self-start sm:self-center border shrink-0 ${
                    theme === 'dark'
                      ? 'bg-slate-950/80 border-slate-800 text-slate-300'
                      : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  <Calendar
                    className={`w-3.5 h-3.5 ${
                      isOrgSection
                        ? theme === 'dark' ? 'text-indigo-400' : 'text-indigo-600'
                        : theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
                    }`}
                  />
                  <span>{exp.period}</span>
                </div>
              </div>

              {/* Responsibilities list */}
              <div className="mt-4 space-y-2.5">
                <p
                  className={`text-xs font-semibold uppercase tracking-wider ${
                    theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  {isOrgSection ? 'Peran & Kegiatan:' : 'Tanggung Jawab & Kontribusi:'}
                </p>
                <ul className="space-y-2">
                  {exp.responsibilities.map((resp, rIdx) => (
                    <li key={rIdx} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isOrgSection
                            ? theme === 'dark' ? 'text-indigo-400' : 'text-indigo-600'
                            : theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
                        }`}
                      />
                      <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}>
                        {resp}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Honest Note for internship / academic thesis context */}
              {exp.note && (
                <div
                  className={`mt-5 p-3.5 rounded-xl border flex items-start gap-2.5 text-xs ${
                    theme === 'dark'
                      ? 'bg-blue-950/30 border-blue-800/40 text-blue-200/90'
                      : 'bg-blue-50 border-blue-200 text-blue-800'
                  }`}
                >
                  <Info className={`w-4 h-4 shrink-0 mt-0.5 ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`} />
                  <span>{exp.note}</span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );

  const tabs: { id: ExperienceFilter; label: string; count: number }[] = [
    { id: 'all', label: 'Semua', count: experiences.length },
    { id: 'work', label: 'Pengalaman Kerja', count: workExperiences.length },
    { id: 'organization', label: 'Pengalaman Organisasi', count: orgExperiences.length },
  ];

  return (
    <section
      id="experience"
      className={`py-20 md:py-28 relative border-t transition-colors ${
        theme === 'dark'
          ? 'bg-[#060b19] border-slate-800/60'
          : 'bg-white border-slate-200/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2
            className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
              theme === 'dark' ? 'text-white' : 'text-slate-900'
            }`}
          >
            Pengalaman Kerja &amp; Organisasi
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mt-3 rounded-full" />
          <p
            className={`mt-4 text-base sm:text-lg leading-relaxed ${
              theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            Terbagi menjadi pengalaman kerja profesional (magang IT, jaringan, live streaming, logistik, &amp; wirausaha) serta keterlibatan aktif di organisasi kemahasiswaan.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-14">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 border cursor-pointer ${
                  isActive
                    ? tab.id === 'organization'
                      ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-500/25'
                      : 'bg-blue-600 text-white border-blue-500 shadow-md shadow-blue-500/25'
                    : theme === 'dark'
                    ? 'bg-slate-900/60 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {tab.id === 'all' && <Layers className="w-3.5 h-3.5" />}
                {tab.id === 'work' && <Briefcase className="w-3.5 h-3.5" />}
                {tab.id === 'organization' && <Users className="w-3.5 h-3.5" />}
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[11px] font-mono ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : theme === 'dark'
                      ? 'bg-slate-800 text-slate-400'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="space-y-16">
          {/* Subsection 1: Pengalaman Kerja */}
          {(activeTab === 'all' || activeTab === 'work') && (
            <div>
              <div className="flex items-center gap-3 mb-8 md:ml-16">
                <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-500">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h3
                    className={`text-xl sm:text-2xl font-bold tracking-tight ${
                      theme === 'dark' ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    Pengalaman Kerja
                  </h3>
                  <p className={`text-xs sm:text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                    Magang industri IT &amp; jaringan, freelance host live, wirausaha digital, dan operasional logistik
                  </p>
                </div>
              </div>
              {renderTimelineList(workExperiences, false)}
            </div>
          )}

          {/* Subsection 2: Pengalaman Organisasi */}
          {(activeTab === 'all' || activeTab === 'organization') && (
            <div>
              <div className="flex items-center gap-3 mb-8 md:ml-16">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h3
                    className={`text-xl sm:text-2xl font-bold tracking-tight ${
                      theme === 'dark' ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    Pengalaman Organisasi
                  </h3>
                  <p className={`text-xs sm:text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                    Kepengurusan BEM Politeknik Negeri Cilacap serta peran aktif sebagai staff &amp; koordinator acara
                  </p>
                </div>
              </div>
              {renderTimelineList(orgExperiences, true)}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
