import React from 'react';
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
  Info
} from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  const { theme } = useTheme();
  const { experiences } = portfolioData;

  const getExperienceIcon = (id: string) => {
    switch (id) {
      case 'pt-sketsa':
        return <Building2 className="w-5 h-5 text-blue-400" />;
      case 'dc-cakung':
        return <Package className="w-5 h-5 text-amber-400" />;
      case 'gojek':
        return <Car className="w-5 h-5 text-emerald-400" />;
      case 'bem-pnc':
        return <Users className="w-5 h-5 text-indigo-400" />;
      case 'host-etawaku':
        return <Tv className="w-5 h-5 text-rose-400" />;
      case 'usaha-efootball':
        return <Gamepad2 className="w-5 h-5 text-cyan-400" />;
      default:
        return <Briefcase className="w-5 h-5 text-blue-400" />;
    }
  };

  return (
    <section 
      id="experience" 
      className={`py-20 md:py-28 relative transition-colors ${
        theme === 'dark' ? 'bg-[#070d1e]' : 'bg-slate-100/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
            theme === 'dark' ? 'text-white' : 'text-slate-900'
          }`}>
            Pengalaman Kerja & Aktivitas
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mt-3 rounded-full" />
          <p className={`mt-4 text-base sm:text-lg leading-relaxed ${
            theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
          }`}>
            Rekam jejak praktis mencakup magang industri bidang IT, operasional logistik, keorganisasian, hingga inisiatif wirausaha digital.
          </p>
        </div>

        {/* Timeline List */}
        <div className="relative border-l-2 border-blue-500/30 ml-4 md:ml-32 space-y-12">
          {experiences.map((exp: ExperienceItem) => {
            const isHighlight = exp.highlight;

            return (
              <div key={exp.id} className="relative pl-6 sm:pl-8 group">
                
                {/* Timeline node icon */}
                <div className={`absolute -left-[17px] top-1.5 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-transform group-hover:scale-110 ${
                  isHighlight
                    ? 'bg-blue-600 border-white text-white shadow-md shadow-blue-500/50'
                    : theme === 'dark'
                    ? 'bg-slate-900 border-blue-500 text-blue-400'
                    : 'bg-white border-blue-500 text-blue-600'
                }`}>
                  {getExperienceIcon(exp.id)}
                </div>

                {/* Experience Card */}
                <div className={`p-6 sm:p-8 rounded-2xl border transition-all duration-300 ${
                  isHighlight
                    ? theme === 'dark'
                      ? 'bg-gradient-to-br from-slate-900 to-[#0e1a38] border-blue-600/50 shadow-xl shadow-blue-950/40 ring-1 ring-blue-500/30'
                      : 'bg-white border-blue-300 shadow-lg ring-1 ring-blue-200'
                    : theme === 'dark'
                    ? 'bg-slate-900/60 border-slate-800/80 hover:border-slate-700 shadow-sm'
                    : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
                }`}>
                  
                  {/* Header Row: Position, Company, Period */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          isHighlight
                            ? 'bg-blue-500/20 text-blue-400 border border-blue-500/40'
                            : theme === 'dark'
                            ? 'bg-slate-800 text-slate-300'
                            : 'bg-slate-100 text-slate-700'
                        }`}>
                          {exp.roleType}
                        </span>
                        {isHighlight && (
                          <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-amber-500/20 text-amber-300 border border-amber-500/30">
                            Pengalaman Utama
                          </span>
                        )}
                      </div>

                      <h3 className={`text-xl font-bold tracking-tight ${
                        theme === 'dark' ? 'text-white' : 'text-slate-900'
                      }`}>
                        {exp.title}
                      </h3>
                      
                      <div className="flex items-center gap-2 text-sm font-medium text-blue-500">
                        <Building2 className="w-4 h-4" />
                        <span>{exp.company}</span>
                      </div>
                    </div>

                    {/* Period badge */}
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono self-start sm:self-center border ${
                      theme === 'dark'
                        ? 'bg-slate-950/80 border-slate-800 text-slate-300'
                        : 'bg-slate-50 border-slate-200 text-slate-600'
                    }`}>
                      <Calendar className="w-3.5 h-3.5 text-blue-500" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  {/* Responsibilities list */}
                  <div className="mt-4 space-y-2.5">
                    <p className={`text-xs font-semibold uppercase tracking-wider ${
                      theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
                    }`}>
                      Tanggung Jawab & Kontribusi:
                    </p>
                    <ul className="space-y-2">
                      {exp.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-2.5 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                          <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}>
                            {resp}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Honest Note for internship / academic thesis context */}
                  {exp.note && (
                    <div className={`mt-5 p-3.5 rounded-xl border flex items-start gap-2.5 text-xs ${
                      theme === 'dark'
                        ? 'bg-blue-950/30 border-blue-800/40 text-blue-200/90'
                        : 'bg-blue-50 border-blue-200 text-blue-800'
                    }`}>
                      <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      <span>{exp.note}</span>
                    </div>
                  )}

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
