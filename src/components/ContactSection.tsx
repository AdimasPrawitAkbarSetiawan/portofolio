import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import {
  Mail,
  MessageSquare,
  Copy,
  Check,
  ExternalLink,
  MapPin
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const { theme } = useTheme();
  const { contact, identity } = portfolioData;

  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  const defaultWaUrl = `https://wa.me/${contact.phoneWhatsApp}?text=${encodeURIComponent(
    `Halo Adimas Akbar, saya melihat portofolio Anda dan tertarik untuk mendiskusikan peluang kerja.`
  )}`;

  return (
    <section
      id="contact"
      className={`py-20 md:py-28 relative border-t transition-colors ${
        theme === 'dark'
          ? 'bg-[#060b19] border-slate-800/60'
          : 'bg-white border-slate-200/80'
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
            theme === 'dark' ? 'text-white' : 'text-slate-900'
          }`}>
            Mari Berkolaborasi
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mt-3 rounded-full" />
          <p className={`mt-4 text-base sm:text-lg leading-relaxed ${
            theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
          }`}>
            Saya terbuka untuk kesempatan kerja, kolaborasi, dan peluang karir di bidang teknologi informasi. Silakan hubungi saya melalui kanal di bawah ini.
          </p>
        </div>

        {/* Direct Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Email Card with Copy Feature */}
          <div className={`p-6 sm:p-7 rounded-2xl border transition-all flex flex-col justify-between ${
            theme === 'dark'
              ? 'bg-slate-900/70 border-slate-800 hover:border-blue-500/40'
              : 'bg-white border-slate-200 hover:border-blue-300 shadow-sm'
          }`}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className={`text-base font-bold ${
                  theme === 'dark' ? 'text-white' : 'text-slate-900'
                }`}>
                  Email Resmi
                </h3>
                <p className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>Siap menerima tawaran &amp; undangan interview</p>
              </div>
            </div>

            <div>
              <div className={`p-3 rounded-xl border flex items-center justify-between gap-2 ${
                theme === 'dark' ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-xs sm:text-sm font-mono truncate text-blue-500 hover:underline"
                >
                  {contact.emailDisplay}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer shrink-0 ${
                    copiedEmail
                      ? 'bg-emerald-500 text-white'
                      : theme === 'dark'
                      ? 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                      : 'bg-slate-200 hover:bg-slate-300 text-slate-800'
                  }`}
                  title="Salin Alamat Email"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>

              {copiedEmail && (
                <div className="mt-2.5 text-xs text-emerald-500 flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" />
                  <span>Alamat email berhasil disalin ke clipboard!</span>
                </div>
              )}
            </div>
          </div>

          {/* WhatsApp Card */}
          <div className={`p-6 sm:p-7 rounded-2xl border transition-all flex flex-col justify-between ${
            theme === 'dark'
              ? 'bg-slate-900/70 border-slate-800 hover:border-emerald-500/40'
              : 'bg-white border-slate-200 hover:border-emerald-300 shadow-sm'
          }`}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h3 className={`text-base font-bold ${
                  theme === 'dark' ? 'text-white' : 'text-slate-900'
                }`}>
                  WhatsApp
                </h3>
                <p className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>Respon cepat untuk diskusi langsung</p>
              </div>
            </div>

            <div className={`p-3 rounded-xl border flex items-center justify-between gap-2 ${
              theme === 'dark' ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
            }`}>
              <span className={`text-xs sm:text-sm font-mono ${
                theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
              }`}>
                {contact.phoneDisplay}
              </span>

              <a
                href={defaultWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors shrink-0"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Chat WhatsApp</span>
              </a>
            </div>
          </div>

          {/* LinkedIn */}
          <a
            href={contact.linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`p-6 sm:p-7 rounded-2xl border flex items-center justify-between gap-4 transition-all group ${
              theme === 'dark'
                ? 'bg-slate-900/70 border-slate-800 hover:border-blue-500/50 hover:bg-slate-900'
                : 'bg-white border-slate-200 hover:border-blue-400 hover:shadow-md shadow-sm'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0">
                <LinkedinIcon className="w-5 h-5" />
              </div>
              <div>
                <h3 className={`text-base font-bold group-hover:text-blue-500 transition-colors ${
                  theme === 'dark' ? 'text-white' : 'text-slate-900'
                }`}>
                  LinkedIn
                </h3>
                <p className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>Profil Profesional &amp; Koneksi Karir</p>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors shrink-0" />
          </a>

          {/* GitHub */}
          <a
            href={contact.gitHubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`p-6 sm:p-7 rounded-2xl border flex items-center justify-between gap-4 transition-all group ${
              theme === 'dark'
                ? 'bg-slate-900/70 border-slate-800 hover:border-cyan-500/50 hover:bg-slate-900'
                : 'bg-white border-slate-200 hover:border-cyan-400 hover:shadow-md shadow-sm'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-cyan-500/10 text-cyan-500 flex items-center justify-center shrink-0">
                <GithubIcon className="w-5 h-5" />
              </div>
              <div>
                <h3 className={`text-base font-bold transition-colors ${
                  theme === 'dark' ? 'text-white group-hover:text-cyan-400' : 'text-slate-900 group-hover:text-cyan-600'
                }`}>
                  GitHub
                </h3>
                <p className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>Repositori Kode &amp; Proyek Web</p>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors shrink-0" />
          </a>

        </div>

        {/* Location & Availability Bar */}
        <div className={`mt-8 p-4 rounded-2xl border flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm ${
          theme === 'dark'
            ? 'bg-slate-900/50 border-slate-800/80 text-slate-300'
            : 'bg-slate-50 border-slate-200 text-slate-700'
        }`}>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-blue-500 shrink-0" />
            <span>{identity.location}</span>
          </div>
          <span className="hidden sm:inline text-slate-500">&bull;</span>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
            <span>{identity.availability}</span>
          </div>
        </div>

      </div>
    </section>
  );
};
