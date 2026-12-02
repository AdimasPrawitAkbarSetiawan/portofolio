import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { portfolioData } from '../data/portfolioData';
import { 
  GraduationCap, 
  Code, 
  Briefcase, 
  UserCheck, 
  Layers, 
  Check
} from 'lucide-react';

export const AboutSection: React.FC = () => {
  const { theme } = useTheme();
  const { quickInfo } = portfolioData;

  const getIconForIndex = (index: number) => {
    switch (index) {
      case 0:
        return <GraduationCap className="w-6 h-6 text-blue-500" />;
      case 1:
        return <Code className="w-6 h-6 text-cyan-500" />;
      case 2:
        return <Briefcase className="w-6 h-6 text-indigo-500" />;
      default:
        return <UserCheck className="w-6 h-6 text-emerald-500" />;
    }
  };

  return (
    <section
      id="about"
      className={`py-20 md:py-28 relative border-t transition-colors ${
        theme === 'dark'
          ? 'bg-[#091124] border-slate-800/60'
          : 'bg-slate-50 border-slate-200/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
            theme === 'dark' ? 'text-white' : 'text-slate-900'
          }`}>
            Tentang Saya
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mt-3 rounded-full" />
          <p className={`mt-4 text-base sm:text-lg leading-relaxed ${
            theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
          }`}>
            Dedikasi dalam rekayasa perangkat lunak web, pemeliharaan sistem IT, dan kesiapan berkontribusi di dunia kerja.
          </p>
        </div>

        {/* 4 Info Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {quickInfo.map((item, idx) => (
            <div
              key={item.label}
              className={`p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                theme === 'dark'
                  ? 'bg-slate-900/60 border-slate-800/80 hover:border-blue-700/50 hover:bg-slate-900 shadow-lg'
                  : 'bg-white border-slate-200 hover:border-blue-400 hover:shadow-md'
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4">
                {getIconForIndex(idx)}
              </div>
              <p className="text-xs font-semibold text-blue-500 uppercase tracking-wider mb-1">
                {item.label}
              </p>
              <h3 className={`text-lg font-bold ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}>
                {item.value}
              </h3>
              <p className={`text-xs mt-1.5 ${
                theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
              }`}>
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Narrative & Focus Areas */}
        <div className={`rounded-3xl p-8 sm:p-10 border ${
          theme === 'dark'
            ? 'bg-slate-900/50 border-blue-900/30'
            : 'bg-white border-slate-200 shadow-sm'
        }`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Story text (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              <h3 className={`text-2xl font-bold ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}>
                Menghubungkan Solusi Digital dengan Kebutuhan Operasional
              </h3>
              
              <p className={`leading-relaxed text-sm sm:text-base ${
                theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
              }`}>
                Saya merupakan lulusan <strong>D3 Teknik Informatika</strong> dari <strong>Politeknik Negeri Cilacap</strong> yang memiliki ketertarikan tinggi pada pengembangan website modern, dukungan teknis komputer, infrastruktur jaringan, serta tata kelola teknologi informasi.
              </p>
              
              <p className={`leading-relaxed text-sm sm:text-base ${
                theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
              }`}>
                Selama masa studi dan pengalaman magang di industri, saya terbiasa membangun aplikasi web fungsional menggunakan <strong>Laravel, PHP, MySQL, dan JavaScript</strong>, serta terlibat langsung dalam pemeliharaan perangkat IT kantor, pemasangan kabel jaringan, penanganan koneksi Wi-Fi, hingga penataan dokumen dan inventaris perusahaan. Selain sistem informasi, saya juga aktif mengembangkan proyek <strong>web game interaktif</strong> seperti <strong>Tebak Favoritku</strong> dan <strong>Love Ladders: Truth or Dare</strong> yang telah dipublikasikan secara online di Vercel.
              </p>

              <p className={`leading-relaxed text-sm sm:text-base ${
                theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
              }`}>
                Dengan etos kerja yang bertanggung jawab, teliti, disiplin, dan kemampuan komunikasi yang baik, saya siap beradaptasi dengan ritme kerja tim serta memberikan kontribusi nyata bagi perusahaan.
              </p>
            </div>

            {/* Practical Focus List (5 cols) */}
            <div className="lg:col-span-5">
              <div className={`p-6 rounded-2xl border space-y-4 ${
                theme === 'dark'
                  ? 'bg-slate-950/60 border-slate-800'
                  : 'bg-slate-50 border-slate-200'
              }`}>
                <h4 className={`text-base font-semibold flex items-center gap-2 ${
                  theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
                }`}>
                  <Layers className="w-5 h-5" />
                  <span>Ruang Lingkup Kompetensi Praktis</span>
                </h4>

                <ul className="space-y-3 text-xs sm:text-sm">
                  <li className="flex items-start gap-2.5">
                    <div className={`p-0.5 rounded-full mt-0.5 shrink-0 ${
                      theme === 'dark' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-100 text-emerald-600'
                    }`}>
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}>
                      <strong>Web Development:</strong> Membangun web application, company profile, &amp; web game interaktif dengan Laravel, PHP, MySQL, &amp; JavaScript.
                    </span>
                  </li>

                  <li className="flex items-start gap-2.5">
                    <div className={`p-0.5 rounded-full mt-0.5 shrink-0 ${
                      theme === 'dark' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-100 text-emerald-600'
                    }`}>
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}>
                      <strong>IT Support:</strong> Troubleshooting perangkat PC, pemeliharaan hardware, dan penanganan kendala pengguna.
                    </span>
                  </li>

                  <li className="flex items-start gap-2.5">
                    <div className={`p-0.5 rounded-full mt-0.5 shrink-0 ${
                      theme === 'dark' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-100 text-emerald-600'
                    }`}>
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}>
                      <strong>Networking:</strong> Pemasangan kabel LAN, konfigurasi access point, dan pemeriksaan koneksi Wi-Fi.
                    </span>
                  </li>

                  <li className="flex items-start gap-2.5">
                    <div className={`p-0.5 rounded-full mt-0.5 shrink-0 ${
                      theme === 'dark' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-100 text-emerald-600'
                    }`}>
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}>
                      <strong>Administrasi &amp; Data:</strong> Pengelolaan arsip dokumen, inventaris barang, dan laporan proyek terstruktur.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
