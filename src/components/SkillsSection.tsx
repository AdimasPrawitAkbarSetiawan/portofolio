import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { portfolioData } from '../data/portfolioData';
import type { SkillCategory } from '../data/portfolioData';
import {
  Code2,
  Network,
  Wrench,
  HeartHandshake,
  Megaphone,
  Languages,
  Sparkles
} from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const { theme } = useTheme();
  const { skills } = portfolioData;
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const getCategoryIcon = (title: string) => {
    switch (title) {
      case 'Web Development':
        return <Code2 className="w-5 h-5 text-blue-500" />;
      case 'IT Support & Networking':
        return <Network className="w-5 h-5 text-cyan-500" />;
      case 'Tools & Administrasi':
        return <Wrench className="w-5 h-5 text-indigo-500" />;
      case 'Soft Skills':
        return <HeartHandshake className="w-5 h-5 text-emerald-500" />;
      case 'Marketing & Komunikasi':
        return <Megaphone className="w-5 h-5 text-rose-500" />;
      case 'Bahasa':
        return <Languages className="w-5 h-5 text-amber-500" />;
      default:
        return <Sparkles className="w-5 h-5 text-blue-500" />;
    }
  };

  const categories = ['all', ...skills.map(s => s.title)];

  const filteredSkills = activeCategory === 'all' 
    ? skills 
    : skills.filter(s => s.title === activeCategory);

  return (
    <section
      id="skills"
      className={`py-20 md:py-28 relative border-t transition-colors ${
        theme === 'dark'
          ? 'bg-[#091124] border-slate-800/60'
          : 'bg-slate-50 border-slate-200/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
            theme === 'dark' ? 'text-white' : 'text-slate-900'
          }`}>
            Keahlian & Keterampilan
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mt-3 rounded-full" />
          <p className={`mt-4 text-base sm:text-lg leading-relaxed ${
            theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
          }`}>
            Kompetensi teknis, operasional IT, komunikasi, dan bahasa yang diterapkan dalam proyek akademik, magang industri, maupun karya mandiri.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 border cursor-pointer ${
                activeCategory === cat
                  ? 'bg-blue-600 text-white border-blue-500 shadow-md shadow-blue-500/25'
                  : theme === 'dark'
                  ? 'bg-slate-900/60 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900'
              }`}
            >
              {cat === 'all' ? 'Semua Kategori' : cat}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((category: SkillCategory) => (
            <div
              key={category.title}
              className={`p-6 sm:p-7 rounded-2xl border transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 ${
                theme === 'dark'
                  ? 'bg-slate-900/50 border-slate-800/80 hover:border-blue-600/50 hover:bg-slate-900 shadow-lg'
                  : 'bg-white border-slate-200 hover:border-blue-400 hover:shadow-md'
              }`}
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0">
                    {getCategoryIcon(category.title)}
                  </div>
                  <div>
                    <h3 className={`font-bold text-lg ${
                      theme === 'dark' ? 'text-white' : 'text-slate-900'
                    }`}>
                      {category.title}
                    </h3>
                  </div>
                </div>

                <p className={`text-xs mb-5 leading-relaxed ${
                  theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
                }`}>
                  {category.description}
                </p>

                {/* Skill Badges */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                        theme === 'dark'
                          ? 'bg-slate-950/70 border-slate-800 text-slate-200 hover:border-blue-500/50 hover:text-blue-300'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-blue-300 hover:text-blue-700'
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                      <span>{skill.name}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom tag note */}
              <div className={`mt-6 pt-4 border-t flex items-center justify-between text-[11px] ${
                theme === 'dark' ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-500'
              }`}>
                <span>{category.skills.length} Keterampilan</span>
                <span className={`font-mono ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`}>{category.title}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
