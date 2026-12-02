import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { portfolioData } from '../data/portfolioData';
import type { EducationItem } from '../data/portfolioData';
import { 
  GraduationCap, 
  Zap, 
  CheckCircle2,
  MapPin
} from 'lucide-react';

export const EducationSection: React.FC = () => {
  const { theme } = useTheme();
  const { education } = portfolioData;

  return (
    <section 
      id="education" 
      className={`py-20 md:py-28 relative transition-colors ${
        theme === 'dark' ? 'bg-[#060c1d]' : 'bg-slate-50'
      }`}
    >
      {/* Background glow effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
            theme === 'dark' ? 'text-white' : 'text-slate-900'
          }`}>
            Pendidikan Formal
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mt-3 rounded-full" />
          <p className={`mt-4 text-base sm:text-lg leading-relaxed ${
            theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
          }`}>
            Fondasi akademik dan kejuruan resmi di bidang teknik informatika dan kelistrikan industri.
          </p>
        </div>

        {/* Education Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {education.map((edu: EducationItem) => {
            const isCollege = edu.iconType === 'college';

            return (
              <div
                key={edu.id}
                className={`group p-6 sm:p-8 rounded-3xl border transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5 ${
                  isCollege
                    ? theme === 'dark'
                      ? 'bg-gradient-to-br from-slate-900 via-[#0a1636] to-[#08122c] border-blue-600/40 hover:border-blue-500 shadow-xl shadow-blue-950/20'
                      : 'bg-white border-blue-200 hover:border-blue-400 shadow-lg shadow-blue-500/5 ring-1 ring-blue-100'
                    : theme === 'dark'
                    ? 'bg-gradient-to-br from-slate-900 via-slate-900/90 to-[#141226] border-slate-800 hover:border-amber-500/50 shadow-xl'
                    : 'bg-white border-slate-200 hover:border-amber-300 shadow-md shadow-slate-200/50'
                }`}
              >
                <div>
                  {/* Top Bar: Logo & Badge */}
                  <div className="flex items-start justify-between gap-4 mb-6">
                    {/* Logo Container */}
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl p-2.5 bg-white flex items-center justify-center shrink-0 shadow-md border border-slate-200/80 ring-2 ring-black/5 group-hover:scale-105 transition-all duration-300">
                        {edu.logo ? (
                          <img 
                            src={edu.logo} 
                            alt={`Logo ${edu.institution}`} 
                            className="w-full h-full object-contain filter drop-shadow-sm" 
                            loading="lazy"
                          />
                        ) : isCollege ? (
                          <GraduationCap className="w-8 h-8 text-blue-600" />
                        ) : (
                          <Zap className="w-8 h-8 text-amber-500" />
                        )}
                      </div>

                      <div>
                        {/* Level badge */}
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-1.5 ${
                          isCollege
                            ? 'bg-blue-500/10 text-blue-500 dark:text-blue-400 border border-blue-500/30'
                            : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30'
                        }`}>
                          {edu.degreeType || (isCollege ? 'Pendidikan Tinggi' : 'Pendidikan Kejuruan')}
                        </span>

                        {/* Location */}
                        {edu.location && (
                          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span>{edu.location}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Small Icon Badge */}
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isCollege
                        ? 'bg-blue-500/10 text-blue-500 dark:text-blue-400'
                        : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                    }`}>
                      {isCollege ? (
                        <GraduationCap className="w-5 h-5" />
                      ) : (
                        <Zap className="w-5 h-5" />
                      )}
                    </div>
                  </div>

                  {/* Institution Title */}
                  <h3 className={`text-xl sm:text-2xl font-bold tracking-tight mb-1.5 group-hover:text-blue-500 transition-colors ${
                    theme === 'dark' ? 'text-white' : 'text-slate-900'
                  }`}>
                    {edu.institution}
                  </h3>

                  {/* Program / Major & Period */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <p className={`text-base font-semibold ${
                      isCollege ? 'text-blue-500 dark:text-blue-400' : 'text-amber-600 dark:text-amber-400'
                    }`}>
                      {edu.program}
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {edu.gpa && (
                        <span className={`text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full border ${
                          theme === 'dark'
                            ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                            : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        }`}>
                          {edu.gpa}
                        </span>
                      )}
                      {edu.period && (
                        <span className={`text-xs font-mono font-medium px-2.5 py-0.5 rounded-full ${
                          theme === 'dark'
                            ? 'bg-slate-800 text-slate-300 border border-slate-700/80'
                            : 'bg-slate-100 text-slate-700 border border-slate-200'
                        }`}>
                          {edu.period}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  <p className={`text-sm leading-relaxed mb-5 ${
                    theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
                  }`}>
                    {edu.description}
                  </p>

                  {/* Highlights / Focus Areas */}
                  {edu.highlights && edu.highlights.length > 0 && (
                    <div className="space-y-2 mb-6">
                      <p className={`text-xs font-semibold uppercase tracking-wider ${
                        theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
                      }`}>
                        Fokus Kompetensi:
                      </p>
                      <ul className="space-y-1.5">
                        {edu.highlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm">
                            <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isCollege ? 'text-blue-500' : 'text-amber-500'
                            }`} />
                            <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}>
                              {highlight}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Bottom Verification Badge */}
                <div className={`pt-4 border-t flex items-center justify-between text-xs ${
                  theme === 'dark' 
                    ? 'border-slate-800 text-slate-400' 
                    : 'border-slate-100 text-slate-500'
                }`}>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>Latar Belakang Resmi & Terverifikasi</span>
                  </div>
                  <span className="font-mono text-[11px] opacity-75">
                    {isCollege ? 'PNC' : 'DP1'}
                  </span>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
