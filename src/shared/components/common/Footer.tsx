import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#093425] text-slate-100 border-t border-emerald-950 font-sans">
      {/* Upper Footer 5-Column Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 sm:gap-10 border-b border-emerald-900/60 text-xs sm:text-sm">
        {/* Col 1: Branding, Description & Social Icons */}
        <div className="space-y-4 md:col-span-1">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-white p-0.5 flex items-center justify-center shrink-0">
              <img
                src="./assets/images/mp-govt-logo.png"
                alt="MP State Emblem"
                className="w-10 h-10 object-contain"
              />
            </div>
            <div>
              <h3 className="font-extrabold text-white text-base sm:text-lg leading-none">
                MPFSTS <span className="text-emerald-400">🌿</span>
              </h3>
              <p className="text-xs text-slate-200 font-semibold mt-1">
                MP Farmers Subsidy Tracking System
              </p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
            {t(
              'कृषकों को उद्यानिकी योजनाओं का लाभ पारदर्शी, सरल एवं समयबद्ध रूप से पहुँचाने हेतु एकीकृत डिजिटल प्लेटफॉर्म।',
              'A transparent digital platform that carries horticulture scheme benefits to every farmer of Madhya Pradesh — and lets them see exactly where their file stands.'
            )}
          </p>

          {/* 5 Social Icon Circles: f, X, ▶, o, in */}
          <div className="flex items-center gap-2 pt-1">
            <a
              href="#"
              className="w-8 h-8 rounded-full bg-white/15 hover:bg-emerald-700 flex items-center justify-center text-sm font-bold text-white transition"
            >
              f
            </a>
            <a
              href="#"
              className="w-8 h-8 rounded-full bg-white/15 hover:bg-emerald-700 flex items-center justify-center text-sm font-bold text-white transition"
            >
              𝕏
            </a>
            <a
              href="#"
              className="w-8 h-8 rounded-full bg-white/15 hover:bg-emerald-700 flex items-center justify-center text-sm font-bold text-white transition"
            >
              ▶
            </a>
            <a
              href="#"
              className="w-8 h-8 rounded-full bg-white/15 hover:bg-emerald-700 flex items-center justify-center text-sm font-bold text-white transition"
            >
              o
            </a>
            <a
              href="#"
              className="w-8 h-8 rounded-full bg-white/15 hover:bg-emerald-700 flex items-center justify-center text-sm font-bold text-white transition"
            >
              in
            </a>
          </div>
        </div>

        {/* Col 2: Important links */}
        <div>
          <h4 className="font-extrabold text-white text-sm sm:text-base mb-3.5 tracking-tight">
            {t('महत्वपूर्ण लिंक', 'Important links')}
          </h4>
          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200 font-medium">
            <li>
              <a href="/" className="hover:text-amber-300 transition">
                {t('मुख्य पृष्ठ', 'Home')}
              </a>
            </li>
            <li>
              <a href="#/portal#schemes" className="hover:text-amber-300 transition">
                {t('योजनाएँ', 'Schemes')}
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-amber-300 transition">
                {t('परिपत्र एवं आदेश', 'Circulars')}
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-amber-300 transition">
                {t('डाउनलोड', 'Downloads')}
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-amber-300 transition">
                {t('संपर्क करें', 'Contact us')}
              </a>
            </li>
          </ul>
        </div>

        {/* Col 3: Help */}
        <div>
          <h4 className="font-extrabold text-white text-sm sm:text-base mb-3.5 tracking-tight">
            {t('सहायता', 'Help')}
          </h4>
          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200 font-medium">
            <li>
              <a href="#" className="hover:text-amber-300 transition">
                FAQs
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-amber-300 transition">
                {t('उपयोगकर्ता मैनुअल', 'User manual')}
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-amber-300 transition">
                {t('वीडियो गाइड', 'Video guide')}
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-amber-300 transition">
                {t('सहायता केंद्र', 'Help centre')}
              </a>
            </li>
            <li>
              <a href="/farmer#grievance" className="hover:text-amber-300 transition">
                {t('शिकायत दर्ज करें', 'Register a grievance')}
              </a>
            </li>
          </ul>
        </div>

        {/* Col 4: Contact us */}
        <div>
          <h4 className="font-extrabold text-white text-sm sm:text-base mb-3.5 tracking-tight">
            {t('हमसे संपर्क करें', 'Contact us')}
          </h4>
          <div className="space-y-3 text-xs sm:text-sm text-slate-200 font-medium">
            <p className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-rose-400 shrink-0 mt-0.5 fill-rose-400/30" />
              <span>
                {t(
                  'उद्यानिकी एवं खाद्य प्रसंस्करण विभाग, म.प्र. शासन, भोपाल — 462001',
                  'Dept. of Horticulture & Food Processing, Govt. of Madhya Pradesh, Bhopal — 462001'
                )}
              </span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-rose-400 shrink-0 fill-rose-400/30" />
              <span className="font-bold text-white">0755-2555700</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>support@mpfsts.mp.gov.in</span>
            </p>
            <p className="flex items-center gap-2.5 text-slate-200">
              <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{t('कार्य दिवस: 10:00 AM – 6:00 PM', 'Working days: 10:00 AM – 6:00 PM')}</span>
            </p>
          </div>
        </div>

        {/* Col 5: Download the mobile app & QR Code */}
        <div className="space-y-3.5">
          <h4 className="font-extrabold text-white text-sm sm:text-base mb-3.5 tracking-tight">
            {t('मोबाइल ऐप डाउनलोड करें', 'Download the mobile app')}
          </h4>

          <div className="space-y-2.5">
            <div className="bg-[#051c14] border border-emerald-800 hover:border-emerald-600 p-2.5 rounded-xl text-left transition cursor-pointer flex items-center gap-3">
              <span className="text-lg text-amber-400 pl-1">▶</span>
              <div>
                <span className="text-[10px] text-slate-300 block uppercase tracking-wider font-extrabold">
                  GET IT ON
                </span>
                <span className="text-xs sm:text-sm font-extrabold text-white block">
                  Google Play
                </span>
              </div>
            </div>

            <div className="bg-[#051c14] border border-emerald-800 hover:border-emerald-600 p-2.5 rounded-xl text-left transition cursor-pointer flex items-center gap-3">
              <span className="text-lg text-slate-200 pl-1">🍎</span>
              <div>
                <span className="text-[10px] text-slate-300 block uppercase tracking-wider font-extrabold">
                  DOWNLOAD ON THE
                </span>
                <span className="text-xs sm:text-sm font-extrabold text-white block">
                  App Store
                </span>
              </div>
            </div>
          </div>

          {/* Official MPFSTS App QR Code */}
          <div className="pt-1">
            <div className="w-16 h-16 bg-white p-1 rounded-xl border border-slate-200 flex items-center justify-center shrink-0">
              <img
                src="./assets/images/mpfsts-qr-code.png"
                alt="MPFSTS App Download QR Code"
                className="w-full h-full object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & NIC Bar */}
      <div className="py-5 px-4 sm:px-6 lg:px-8 text-xs sm:text-sm text-slate-200">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3.5">
          {/* Center Copyright & Links */}
          <div className="text-center font-medium space-x-2 text-xs sm:text-sm text-slate-200">
            <span>
              © 2026{' '}
              {t(
                'उद्यानिकी एवं खाद्य प्रसंस्करण विभाग, म.प्र. शासन। सर्वाधिकार सुरक्षित।',
                'Dept. of Horticulture & Food Processing, Govt. of Madhya Pradesh. All rights reserved.'
              )}
            </span>
            <span>•</span>
            <a href="#" className="hover:text-amber-300 transition">
              {t('गोपनीयता नीति', 'Privacy policy')}
            </a>
            <span>•</span>
            <a href="#" className="hover:text-amber-300 transition">
              {t('उपयोग की शर्तें', 'Terms & Conditions')}
            </a>
            <span>•</span>
            <a href="#" className="hover:text-amber-300 transition">
              {t('वेबसाइट नीति', 'Website policy')}
            </a>
          </div>

          {/* Far Right NIC Attribution */}
          <div className="font-extrabold text-white flex items-center gap-1.5 text-xs sm:text-sm shrink-0">
            <span className="text-emerald-400 font-black tracking-wider text-sm sm:text-base">
              NIC
            </span>
            <span className="text-xs text-slate-200 font-bold">
              {t('राष्ट्रीय सूचना विज्ञान केंद्र', 'National Informatics Centre')}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
