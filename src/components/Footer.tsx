import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { 
  Terminal, 
  ArrowUp, 
  MessageSquare
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { theme } = useTheme();
  const { identity, contact } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer 
      className={`border-t transition-colors ${
        theme === 'dark' 
          ? 'bg-[#040814] border-slate-800/70 text-slate-400' 
          : 'bg-slate-50 border-slate-200 text-slate-600'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          {/* Brand Info (5 cols) */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
                <Terminal className="w-4 h-4" />
              </div>
              <span className={`font-bold text-lg tracking-tight ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}>
                {identity.fullName}
              </span>
            </div>

            <p className="text-xs sm:text-sm leading-relaxed max-w-sm">
              {identity.headline}. Berkomitmen membangun solusi web berkualitas dan pemeliharaan infrastruktur IT yang andal.
            </p>
          </div>

          {/* Quick Nav Links (4 cols) */}
          <div className="md:col-span-4 flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm">
            <a href="#home" className="hover:text-blue-500 transition-colors">Home</a>
            <a href="#about" className="hover:text-blue-500 transition-colors">About</a>
            <a href="#experience" className="hover:text-blue-500 transition-colors">Experience</a>
            <a href="#skills" className="hover:text-blue-500 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-blue-500 transition-colors">Projects</a>
            <a href="#education" className="hover:text-blue-500 transition-colors">Education</a>
            <a href="#contact" className="hover:text-blue-500 transition-colors">Contact</a>
          </div>

          {/* Socials & Back to Top (3 cols) */}
          <div className="md:col-span-3 flex items-center md:justify-end gap-3">
            <a
              href={contact.gitHubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className={`p-2.5 rounded-xl border transition-colors ${
                theme === 'dark'
                  ? 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            <a
              href={contact.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className={`p-2.5 rounded-xl border transition-colors ${
                theme === 'dark'
                  ? 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>

            <a
              href={`https://wa.me/${contact.phoneWhatsApp}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Contact"
              className={`p-2.5 rounded-xl border transition-colors ${
                theme === 'dark'
                  ? 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
            </a>

            {/* Back to top button */}
            <button
              onClick={scrollToTop}
              aria-label="Kembali ke atas"
              title="Kembali ke atas"
              className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition-colors shadow-md shadow-blue-500/20 cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className={`mt-8 pt-6 border-t flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2 ${
          theme === 'dark' ? 'border-slate-800/70' : 'border-slate-200'
        }`}>
          <p>
            &copy; {currentYear} {identity.displayName}. Seluruh hak cipta dilindungi undang-undang.
          </p>
          <p className="flex items-center gap-1 font-mono">
            <span>Dirancang dengan React, TypeScript, & Tailwind CSS</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
