import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { 
  Mail, 
  MessageSquare, 
  Copy, 
  Check, 
  Send, 
  ExternalLink,
  Loader2,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const { theme } = useTheme();
  const { contact } = portfolioData;

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({
    senderName: '',
    senderEmail: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  // 1. Direct Form Submit via FormSubmit AJAX (Tidak memerlukan aplikasi email terpasang)
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setStatusMessage('');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${contact.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name: formData.senderName,
          email: formData.senderEmail,
          _subject: formData.subject || `Kontak Portofolio dari ${formData.senderName || 'Recruiter'}`,
          message: formData.message,
        }),
      });

      const data = await response.json();

      if (response.ok && (data.success === 'true' || data.success === true)) {
        setSubmitStatus('success');
        setStatusMessage('Pesan berhasil terkirim langsung ke email Adimas! Terima kasih atas pesan Anda.');
        setFormData({ senderName: '', senderEmail: '', subject: '', message: '' });
      } else {
        throw new Error(data.message || 'Gagal mengirim');
      }
    } catch {
      setSubmitStatus('error');
      setStatusMessage(
        'Layanan form otomatis sedang memerlukan aktivasi atau terkendala jaringan. Silakan gunakan tombol Gmail Web atau WhatsApp di bawah ini untuk pengiriman instan.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // 2. Open Gmail Web in Browser Tab (Solusi terbaik untuk pengguna tanpa aplikasi desktop email)
  const handleOpenGmailWeb = () => {
    const su = encodeURIComponent(
      formData.subject || `Peluang Kerja / Kontak Portofolio dari ${formData.senderName || 'Recruiter'}`
    );
    const body = encodeURIComponent(
      `Halo Adimas,\n\nNama: ${formData.senderName || '-'}\nEmail: ${formData.senderEmail || '-'}\n\nPesan:\n${formData.message || '-'}\n\nSalam,\n${formData.senderName || '-'}`
    );
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${contact.email}&su=${su}&body=${body}`, '_blank');
  };

  // 3. Open WhatsApp with prefilled message
  const handleOpenWhatsApp = () => {
    const text = encodeURIComponent(
      `Halo Adimas Akbar,\nNama: ${formData.senderName || '-'}\nEmail: ${formData.senderEmail || '-'}\nSubjek: ${formData.subject || 'Peluang Kerja / Diskusi'}\n\nPesan:\n${formData.message || 'Saya melihat portofolio Anda dan tertarik untuk mendiskusikan peluang kerja.'}`
    );
    window.open(`https://wa.me/${contact.phoneWhatsApp}?text=${text}`, '_blank');
  };

  // 4. Fallback Default Email App (Outlook / Windows Mail)
  const handleOpenMailto = () => {
    const mailtoSubject = encodeURIComponent(
      formData.subject || `Peluang Kerja / Kontak Portofolio dari ${formData.senderName || 'Recruiter'}`
    );
    const mailtoBody = encodeURIComponent(
      `Halo Adimas,\n\nNama: ${formData.senderName}\nEmail: ${formData.senderEmail}\n\nPesan:\n${formData.message}\n\nSalam,\n${formData.senderName}`
    );
    window.location.href = `mailto:${contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
  };

  const defaultWaUrl = `https://wa.me/${contact.phoneWhatsApp}?text=${encodeURIComponent(
    `Halo Adimas Akbar, saya melihat portofolio Anda dan tertarik untuk mendiskusikan peluang kerja.`
  )}`;

  return (
    <section 
      id="contact" 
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
            Let's Work Together
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mt-3 rounded-full" />
          <p className={`mt-4 text-base sm:text-lg leading-relaxed ${
            theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
          }`}>
            Saya terbuka untuk kesempatan kerja, kolaborasi, dan peluang karir di bidang teknologi informasi.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Contact Cards (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Email Card with Copy Feature */}
            <div className={`p-6 rounded-2xl border transition-all ${
              theme === 'dark'
                ? 'bg-slate-900/70 border-slate-800'
                : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className={`text-sm font-semibold ${
                      theme === 'dark' ? 'text-white' : 'text-slate-900'
                    }`}>
                      Email Resmi
                    </h4>
                    <p className="text-xs text-slate-400">Siap menerima tawaran & undangan interview</p>
                  </div>
                </div>
              </div>

              <div className={`p-3 rounded-xl border flex items-center justify-between gap-2 my-2 ${
                theme === 'dark' ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}>
                <span className="text-xs sm:text-sm font-mono truncate text-blue-400">
                  {contact.emailDisplay}
                </span>

                <button
                  onClick={handleCopyEmail}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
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
                <div className="mt-2 text-xs text-emerald-400 flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" />
                  <span>Alamat email berhasil disalin ke clipboard!</span>
                </div>
              )}
            </div>

            {/* WhatsApp Card */}
            <div className={`p-6 rounded-2xl border transition-all ${
              theme === 'dark'
                ? 'bg-slate-900/70 border-slate-800'
                : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className={`text-sm font-semibold ${
                      theme === 'dark' ? 'text-white' : 'text-slate-900'
                    }`}>
                      WhatsApp
                    </h4>
                    <p className="text-xs text-slate-400">Respon cepat untuk diskusi langsung</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mt-3">
                <span className="text-xs sm:text-sm font-mono text-slate-300 dark:text-slate-400">
                  {contact.phoneDisplay}
                </span>

                <a
                  href={defaultWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Kirim WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Professional Socials Row: LinkedIn & GitHub */}
            <div className="grid grid-cols-2 gap-4">
              {/* LinkedIn */}
              <a
                href={contact.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-5 rounded-2xl border flex flex-col justify-between transition-all group ${
                  theme === 'dark'
                    ? 'bg-slate-900/60 border-slate-800 hover:border-blue-500/50 hover:bg-slate-900'
                    : 'bg-white border-slate-200 hover:border-blue-400 hover:shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <LinkedinIcon className="w-5 h-5 text-blue-500" />
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-blue-400 transition-colors" />
                </div>
                <div>
                  <h5 className={`text-sm font-semibold ${
                    theme === 'dark' ? 'text-white' : 'text-slate-900'
                  }`}>
                    LinkedIn
                  </h5>
                  <p className="text-[11px] text-slate-400">Profil Profesional</p>
                </div>
              </a>

              {/* GitHub */}
              <a
                href={contact.gitHubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-5 rounded-2xl border flex flex-col justify-between transition-all group ${
                  theme === 'dark'
                    ? 'bg-slate-900/60 border-slate-800 hover:border-cyan-500/50 hover:bg-slate-900'
                    : 'bg-white border-slate-200 hover:border-cyan-400 hover:shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <GithubIcon className="w-5 h-5 text-cyan-400" />
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                </div>
                <div>
                  <h5 className={`text-sm font-semibold ${
                    theme === 'dark' ? 'text-white' : 'text-slate-900'
                  }`}>
                    GitHub
                  </h5>
                  <p className="text-[11px] text-slate-400">Repositori Proyek</p>
                </div>
              </a>
            </div>

          </div>

          {/* Right Column: Interactive Send Message Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className={`p-6 sm:p-8 rounded-3xl border ${
              theme === 'dark'
                ? 'bg-slate-900/70 border-slate-800/90 shadow-xl'
                : 'bg-white border-slate-200 shadow-md'
            }`}>
              <div className="mb-6">
                <h3 className={`text-xl font-bold tracking-tight ${
                  theme === 'dark' ? 'text-white' : 'text-slate-900'
                }`}>
                  Kirim Pesan Langsung
                </h3>
                <p className={`text-xs sm:text-sm mt-1 ${
                  theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
                }`}>
                  Kirim pesan langsung ke email <strong className="text-blue-500">{contact.emailDisplay}</strong> tanpa kendala.
                </p>
              </div>

              {/* Status Alert if Success */}
              {submitStatus === 'success' && (
                <div className="mb-6 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-3 text-emerald-400">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-sm font-semibold">Pesan Berhasil Terkirim!</h5>
                    <p className="text-xs text-emerald-300/90 mt-0.5">{statusMessage}</p>
                  </div>
                </div>
              )}

              {/* Status Alert if Error */}
              {submitStatus === 'error' && (
                <div className="mb-6 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3 text-amber-400">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-sm font-semibold">Opsi Pengiriman Cepat Tersedia</h5>
                    <p className="text-xs text-amber-300/90 mt-0.5">{statusMessage}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 ${
                      theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                    }`}>
                      Nama Lengkap / Perusahaan
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: HRD PT Maju Terus"
                      value={formData.senderName}
                      onChange={(e) => setFormData({ ...formData, senderName: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                        theme === 'dark'
                          ? 'bg-slate-950/80 border-slate-800 text-white placeholder:text-slate-600'
                          : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400'
                      }`}
                    />
                  </div>

                  <div>
                    <label className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 ${
                      theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                    }`}>
                      Alamat Email Anda
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="recruiter@perusahaan.com"
                      value={formData.senderEmail}
                      onChange={(e) => setFormData({ ...formData, senderEmail: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                        theme === 'dark'
                          ? 'bg-slate-950/80 border-slate-800 text-white placeholder:text-slate-600'
                          : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 ${
                    theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                  }`}>
                    Subjek / Posisi Pekerjaan
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Tawaran Posisi Junior Web Developer / IT Support"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                      theme === 'dark'
                        ? 'bg-slate-950/80 border-slate-800 text-white placeholder:text-slate-600'
                        : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400'
                    }`}
                  />
                </div>

                <div>
                  <label className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 ${
                    theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                  }`}>
                    Isi Pesan
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tuliskan detail undangan wawancara, kriteria pekerjaan, atau pertanyaan Anda di sini..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors resize-none ${
                      theme === 'dark'
                        ? 'bg-slate-950/80 border-slate-800 text-white placeholder:text-slate-600'
                        : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400'
                    }`}
                  />
                </div>

                {/* Main Submit Button (Direct API) */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-lg shadow-blue-500/25 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Mengirim Pesan...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Kirim Pesan Sekarang</span>
                    </>
                  )}
                </button>

                {/* Alternative Quick-Send Buttons */}
                <div className="pt-4 border-t border-slate-800/60 dark:border-slate-800">
                  <p className={`text-xs text-center font-medium mb-3 ${
                    theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
                  }`}>
                    Atau kirim langsung tanpa formulir melalui:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {/* Gmail Web (Opens in Browser tab) */}
                    <button
                      type="button"
                      onClick={handleOpenGmailWeb}
                      className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        theme === 'dark'
                          ? 'bg-slate-950/80 hover:bg-slate-800 border-red-500/30 text-red-400 hover:text-red-300'
                          : 'bg-red-50 hover:bg-red-100 border-red-200 text-red-700'
                      }`}
                      title="Buka tab baru Gmail Web dengan pesan terisi otomatis"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Gmail Web</span>
                    </button>

                    {/* WhatsApp */}
                    <button
                      type="button"
                      onClick={handleOpenWhatsApp}
                      className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        theme === 'dark'
                          ? 'bg-slate-950/80 hover:bg-slate-800 border-emerald-500/30 text-emerald-400 hover:text-emerald-300'
                          : 'bg-emerald-50 hover:bg-emerald-100 border-emerald-200 text-emerald-700'
                      }`}
                      title="Kirim pesan langsung ke WhatsApp Adimas"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </button>

                    {/* Desktop App (Outlook / Mail) */}
                    <button
                      type="button"
                      onClick={handleOpenMailto}
                      className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        theme === 'dark'
                          ? 'bg-slate-950/80 hover:bg-slate-800 border-slate-700 text-slate-300 hover:text-white'
                          : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700'
                      }`}
                      title="Buka aplikasi email desktop default (Outlook, Thunderbird, Mail)"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>App Desktop</span>
                    </button>
                  </div>
                </div>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
