import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { portfolioData } from '../data/portfolioData';
import { 
  ArrowRight, 
  Download, 
  Mail, 
  Server, 
  Globe, 
  Wifi, 
  Terminal,
  CheckCircle2
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { theme } = useTheme();
  const { identity } = portfolioData;
  const [imgError, setImgError] = useState(false);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className={`relative min-h-[92vh] pt-28 pb-16 md:pt-36 md:pb-24 flex items-center overflow-hidden transition-colors duration-300 ${
        theme === 'dark'
          ? 'bg-[#060b19] bg-tech-grid-dark'
          : 'bg-white bg-tech-grid-light'
      }`}
    >
      {/* Background ambient glow circles */}
      <div className={`absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 md:w-[32rem] md:h-[32rem] rounded-full blur-3xl pointer-events-none ${
        theme === 'dark' ? 'bg-blue-600/12' : 'bg-blue-400/10'
      }`} />
      <div className={`absolute top-1/3 right-10 w-72 h-72 rounded-full blur-3xl pointer-events-none ${
        theme === 'dark' ? 'bg-cyan-500/8' : 'bg-sky-300/15'
      }`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            
            {/* Availability Pill */}
            <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs md:text-sm font-medium border transition-colors ${
              theme === 'dark'
                ? 'bg-blue-950/60 border-blue-800/60 text-blue-300'
                : 'bg-blue-50 border-blue-200 text-blue-700'
            }`}>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>{identity.availability}</span>
            </div>

            {/* Main Greeting & Headline */}
            <div className="space-y-2">
              <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}>
                Hi, I'm{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400">
                  {identity.displayName}
                </span>
              </h1>
              
              {/* Professional Headline */}
              <div className="pt-1">
                <h2 className={`text-lg sm:text-xl md:text-2xl font-semibold tracking-wide flex flex-wrap items-center gap-2 ${
                  theme === 'dark' ? 'text-slate-200' : 'text-slate-700'
                }`}>
                  <span className={theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}>IT Support</span>
                  <span className="text-slate-400">•</span>
                  <span className={theme === 'dark' ? 'text-cyan-400' : 'text-cyan-600'}>Web Developer</span>
                  <span className="text-slate-400">•</span>
                  <span className={theme === 'dark' ? 'text-indigo-400' : 'text-indigo-600'}>Networking</span>
                </h2>
                <p className="text-xs sm:text-sm font-mono text-slate-500 dark:text-slate-400 mt-1">
                  {identity.fullName} &bull; {identity.subHeadline}
                </p>
              </div>
            </div>

            {/* Natural Bio */}
            <p className={`text-base sm:text-lg leading-relaxed max-w-2xl ${
              theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
            }`}>
              {identity.bio}
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
              {/* Lihat Proyek */}
              <a
                href="#projects"
                onClick={(e) => scrollToSection(e, 'projects')}
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-600/30 hover:shadow-blue-600/40 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 text-sm sm:text-base group"
              >
                <span>Lihat Proyek</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              {/* Download CV */}
              <a
                href={identity.cvPath}
                download="CV_Adimas_Prawit_Akbar.pdf"
                className={`flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold border transition-all duration-200 text-sm sm:text-base ${
                  theme === 'dark'
                    ? 'border-blue-900/60 bg-slate-900/80 text-blue-300 hover:bg-slate-800 hover:text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </a>

              {/* Hubungi Saya */}
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                className={`flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold border transition-all duration-200 text-sm sm:text-base ${
                  theme === 'dark'
                    ? 'border-slate-800 bg-slate-900/40 text-slate-300 hover:text-white hover:border-slate-700'
                    : 'border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Mail className="w-4 h-4" />
                <span>Hubungi Saya</span>
              </a>
            </div>

            {/* Quick Tech Highlights Badge Row */}
            <div className="pt-4 flex flex-wrap items-center gap-2 text-xs font-mono">
              <span className={`px-2.5 py-1 rounded-md border ${
                theme === 'dark' ? 'bg-slate-900/80 border-slate-800 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
              }`}>
                Laravel & PHP
              </span>
              <span className={`px-2.5 py-1 rounded-md border ${
                theme === 'dark' ? 'bg-slate-900/80 border-slate-800 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
              }`}>
                HTML &bull; CSS &bull; JS
              </span>
              <span className={`px-2.5 py-1 rounded-md border ${
                theme === 'dark' ? 'bg-slate-900/80 border-slate-800 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
              }`}>
                Interactive Web Games
              </span>
              <span className={`px-2.5 py-1 rounded-md border ${
                theme === 'dark' ? 'bg-slate-900/80 border-slate-800 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
              }`}>
                LAN / Wi-Fi Setup
              </span>
              <span className={`px-2.5 py-1 rounded-md border ${
                theme === 'dark' ? 'bg-slate-900/80 border-slate-800 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
              }`}>
                IT Troubleshooting
              </span>
            </div>

          </div>

          {/* Right Column: Visual Profile Card & Tech Frame (5 cols) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm sm:max-w-md">
              
              {/* Outer Framed Profile Card */}
              <div className={`relative rounded-3xl p-[1.5px] transition-all duration-300 ${
                theme === 'dark'
                  ? 'bg-gradient-to-br from-blue-500/60 via-slate-700/60 to-cyan-500/50 glow-blue'
                  : 'bg-gradient-to-br from-blue-200 via-slate-200 to-cyan-200 shadow-xl shadow-slate-200/70'
              }`}>
                
                {/* Inner Card Container */}
                <div className={`rounded-[22px] p-6 flex flex-col items-center text-center backdrop-blur-xl ${
                  theme === 'dark' ? 'bg-[#0b1329]' : 'bg-white'
                }`}>
                  
                  {/* Photo Profile Area */}
                  <div className="relative group w-44 h-44 sm:w-52 sm:h-52 mb-5">
                    {/* Soft glow behind avatar */}
                    <div className={`absolute inset-0 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-400 blur-md transition-opacity ${
                      theme === 'dark' ? 'opacity-30 group-hover:opacity-55' : 'opacity-15 group-hover:opacity-30'
                    }`} />
                    
                    {/* Actual Image / Fallback Placeholder */}
                    <div className={`relative w-full h-full rounded-2xl overflow-hidden border-2 flex items-center justify-center ${
                      theme === 'dark'
                        ? 'bg-slate-900 border-blue-500/40'
                        : 'bg-slate-100 border-blue-200'
                    }`}>
                      {!imgError ? (
                        <img
                          src={identity.profilePhoto}
                          alt={identity.fullName}
                          onError={() => setImgError(true)}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <img
                          src="/profile-placeholder.svg"
                          alt="Placeholder Avatar"
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>

                    {/* Floating mini badge: Verified Tech */}
                    <div className={`absolute -bottom-2 -right-2 bg-blue-600 text-white p-2 rounded-xl shadow-lg border-2 flex items-center justify-center ${
                      theme === 'dark' ? 'border-[#0b1329]' : 'border-white'
                    }`}>
                      <Terminal className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Profile Card Info */}
                  <h3 className={`text-xl font-bold tracking-tight ${
                    theme === 'dark' ? 'text-white' : 'text-slate-900'
                  }`}>
                    {identity.fullName}
                  </h3>
                  <p className={`text-xs font-medium font-mono mt-0.5 ${
                    theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
                  }`}>
                    D3 Teknik Informatika • PNC
                  </p>

                  <p className={`text-xs mt-3 leading-relaxed px-2 ${
                    theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
                  }`}>
                    Fokus pada Web Development, Web Game interaktif, IT Support operasional, &amp; infrastruktur jaringan.
                  </p>

                  {/* Quick Feature Badges Grid */}
                  <div className={`grid grid-cols-2 gap-2.5 w-full mt-5 pt-4 border-t ${
                    theme === 'dark' ? 'border-slate-800' : 'border-slate-200'
                  }`}>
                    <div className={`p-2.5 rounded-xl text-left border ${
                      theme === 'dark' ? 'bg-slate-900/70 border-slate-800' : 'bg-slate-50 border-slate-200/80'
                    }`}>
                      <div className={`flex items-center gap-1.5 text-xs font-semibold mb-1 ${
                        theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
                      }`}>
                        <Globe className="w-3.5 h-3.5" />
                        <span>Web Dev</span>
                      </div>
                      <p className={`text-[11px] ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>Web Apps &amp; Web Games</p>
                    </div>

                    <div className={`p-2.5 rounded-xl text-left border ${
                      theme === 'dark' ? 'bg-slate-900/70 border-slate-800' : 'bg-slate-50 border-slate-200/80'
                    }`}>
                      <div className={`flex items-center gap-1.5 text-xs font-semibold mb-1 ${
                        theme === 'dark' ? 'text-cyan-400' : 'text-cyan-600'
                      }`}>
                        <Server className="w-3.5 h-3.5" />
                        <span>IT Support</span>
                      </div>
                      <p className={`text-[11px] ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>Hardware &amp; System</p>
                    </div>

                    <div className={`p-2.5 rounded-xl text-left border ${
                      theme === 'dark' ? 'bg-slate-900/70 border-slate-800' : 'bg-slate-50 border-slate-200/80'
                    }`}>
                      <div className={`flex items-center gap-1.5 text-xs font-semibold mb-1 ${
                        theme === 'dark' ? 'text-indigo-400' : 'text-indigo-600'
                      }`}>
                        <Wifi className="w-3.5 h-3.5" />
                        <span>Networking</span>
                      </div>
                      <p className={`text-[11px] ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>LAN, AP &amp; Wi-Fi</p>
                    </div>

                    <div className={`p-2.5 rounded-xl text-left border ${
                      theme === 'dark' ? 'bg-slate-900/70 border-slate-800' : 'bg-slate-50 border-slate-200/80'
                    }`}>
                      <div className={`flex items-center gap-1.5 text-xs font-semibold mb-1 ${
                        theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'
                      }`}>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Siap Kerja</span>
                      </div>
                      <p className={`text-[11px] ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>Adaptif &amp; Disiplin</p>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
