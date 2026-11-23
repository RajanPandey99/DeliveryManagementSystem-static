import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  CheckSquare,
  User,
  Sprout,
  ArrowLeft,
  ChevronDown,
  Building2,
  Landmark,
  ShieldCheck,
  Bell,
  KeyRound,
  BookOpen,
  Store,
  ClipboardCheck,
  ListChecks,
  Trophy,
  Download,
  HelpCircle,
  MessageSquareWarning,
  Workflow,
  Truck,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { useAccessibility } from '../../hooks/useAccessibility';

/** Header titles for panels ported from the live screen set (mpfsts.tserver.co.in). */
const ROUTE_PANELS = [
  {
    prefix: '/vendor',
    titleHi: 'विक्रेता / निर्माता पैनल',
    titleEn: 'Vendor / Manufacturer Panel',
    subtitleHi: 'Jain Irrigation Systems Ltd. · पैनलबद्ध · 28 जिले',
    subtitleEn: 'Jain Irrigation Systems Ltd. · Empanelled · 28 districts',
  },
  {
    prefix: '/admin',
    titleHi: 'पोर्टल प्रशासन एवं CMS',
    titleEn: 'Portal Administration & CMS',
    subtitleHi: 'राज्य स्तर · संचालनालय, भोपाल · पूर्ण अधिकार',
    subtitleEn: 'State level · Directorate, Bhopal · Full privileges',
  },
  {
    prefix: '/supermaster',
    titleHi: 'सुपर मास्टर पैनल',
    titleEn: 'Supermaster Panel',
    subtitleHi: 'राज्य स्तर · संचालनालय, भोपाल · लक्ष्य एवं मास्टर विन्यास',
    subtitleEn: 'State level · Directorate, Bhopal · target & master configuration',
  },
  {
    prefix: '/reports',
    titleHi: 'रिपोर्ट एवं विश्लेषण',
    titleEn: 'Reports & Analytics',
    subtitleHi: 'लॉग इन अनुसार रिपोर्ट · MIS · AI विश्लेषण',
    subtitleEn: 'Login-wise reports · MIS · AI analytics',
  },
  {
    prefix: '/flowcharts',
    titleHi: 'प्रक्रिया फ्लो चार्ट',
    titleEn: 'Process Flow Charts',
    subtitleHi: 'विभाग के अधिकृत डाटा फ्लो डायग्राम से पुनर्निर्मित',
    subtitleEn: "Rebuilt from the department's official Data Flow Diagrams",
  },
  {
    prefix: '/ai-suite',
    titleHi: 'AI एवं उन्नत सुविधाएँ',
    titleEn: 'AI & Advanced Features',
    subtitleHi: 'MPFSTS पोर्टल हेतु प्रस्तावित बारह क्षमताएँ',
    subtitleEn: 'Twelve capabilities proposed for the MPFSTS portal',
  },
  {
    prefix: '/delivery-management',
    titleHi: 'सामग्री वितरण प्रबंधन प्रणाली',
    titleEn: 'Delivery Management System',
    subtitleHi: 'योजना अंतर्गत चयनित किसानों को स्वीकृत सामग्री का वितरण एवं ऑनलाइन ट्रैकिंग',
    subtitleEn: 'Distribution of approved materials to selected farmers & online tracking',
  },
];

// Registration and Login share one size, so the two header buttons and their menus line up.
const MENU_BUTTON =
  'inline-flex w-full items-center justify-center gap-1.5 sm:gap-2 h-8 sm:h-9 px-2.5 sm:px-4 rounded-full border font-bold text-xs sm:text-sm shadow-sm transition cursor-pointer';
const MENU_PANEL =
  'absolute right-0 mt-2 w-80 max-w-[90vw] bg-white rounded-2xl shadow-2xl border border-[#ded5bf] py-2 z-50 duration-150';
const MENU_ITEM =
  'flex items-center gap-3 px-4 py-2.5 text-xs font-semibold text-slate-800 transition';
const MENU_TILE = 'w-8 h-8 rounded-xl flex items-center justify-center shrink-0';

/**
 * The public header's "Important links" menu, mirroring the live portal's dropdown of the same
 * name. Entries point at a route, or at a scroll anchor on the portal page; the FAQ / help entry
 * opens the Udyaniki Mitra assistant instead.
 */
const IMPORTANT_LINKS: {
  to?: string;
  icon: React.ComponentType<{ className?: string }>;
  tile: string;
  hover: string;
  labelHi: string;
  labelEn: string;
  subHi: string;
  subEn: string;
}[] = [
  {
    to: '/gateway',
    icon: Building2,
    tile: 'bg-sky-100 text-sky-800',
    hover: 'hover:bg-sky-50 hover:text-sky-900',
    labelHi: 'विभाग',
    labelEn: 'Department',
    subHi: 'उद्यानिकी एवं खाद्य प्रसंस्करण विभाग',
    subEn: 'Horticulture & Food Processing Dept.',
  },
  {
    to: '/portal#schemes',
    icon: BookOpen,
    tile: 'bg-emerald-100 text-emerald-800',
    hover: 'hover:bg-emerald-50 hover:text-emerald-900',
    labelHi: 'योजनाएँ',
    labelEn: 'Schemes',
    subHi: 'प्रमुख योजनाएं — PDMC, MIDH, RKVY',
    subEn: 'Major schemes — PDMC, MIDH, RKVY',
  },
  {
    to: '/portal#services',
    icon: Sprout,
    tile: 'bg-lime-100 text-lime-800',
    hover: 'hover:bg-lime-50 hover:text-lime-900',
    labelHi: 'कृषक कॉर्नर',
    labelEn: 'Farmer corner',
    subHi: 'कृषक सेवाएं',
    subEn: 'Farmer services',
  },
  {
    to: '/auth#vendor',
    icon: Store,
    tile: 'bg-indigo-100 text-indigo-800',
    hover: 'hover:bg-indigo-50 hover:text-indigo-900',
    labelHi: 'विक्रेता / निर्माता',
    labelEn: 'Vendors / manufacturers',
    subHi: 'विक्रेता लॉगिन एवं पंजीयन',
    subEn: 'Vendor login & registration',
  },
  {
    to: '/farmer#my_apps',
    icon: ClipboardCheck,
    tile: 'bg-amber-100 text-amber-800',
    hover: 'hover:bg-amber-50 hover:text-amber-900',
    labelHi: 'आवेदन ट्रैक करें',
    labelEn: 'Track application',
    subHi: 'मेरे आवेदन एवं उनकी स्थिति',
    subEn: 'My applications and their status',
  },
  {
    to: '/reports#status',
    icon: ListChecks,
    tile: 'bg-teal-100 text-teal-800',
    hover: 'hover:bg-teal-50 hover:text-teal-900',
    labelHi: 'हितग्राही सूची',
    labelEn: 'Beneficiary list',
    subHi: 'आवेदन स्थिति रिपोर्ट',
    subEn: 'Application status report',
  },
  {
    to: '/portal#success-stories',
    icon: Trophy,
    tile: 'bg-yellow-100 text-yellow-800',
    hover: 'hover:bg-yellow-50 hover:text-yellow-900',
    labelHi: 'सफलता की कहानी',
    labelEn: 'Success stories',
    subHi: 'हमारे लाभार्थी, हमारी सफलता',
    subEn: 'Our beneficiaries, our success',
  },
  {
    to: '/reports#index',
    icon: Download,
    tile: 'bg-slate-100 text-slate-700',
    hover: 'hover:bg-slate-50 hover:text-slate-900',
    labelHi: 'डाउनलोड',
    labelEn: 'Downloads',
    subHi: 'रिपोर्ट सूची एवं डाउनलोड',
    subEn: 'Report index & downloads',
  },
  {
    icon: HelpCircle,
    tile: 'bg-violet-100 text-violet-800',
    hover: 'hover:bg-violet-50 hover:text-violet-900',
    labelHi: 'सामान्य प्रश्न / सहायता',
    labelEn: 'FAQ / help',
    subHi: 'उद्यानिकी मित्र — AI सहायक',
    subEn: 'Udyaniki Mitra — AI assistant',
  },
  {
    to: '/farmer#grievance',
    icon: MessageSquareWarning,
    tile: 'bg-rose-100 text-rose-800',
    hover: 'hover:bg-rose-50 hover:text-rose-900',
    labelHi: 'शिकायत',
    labelEn: 'Grievance',
    subHi: 'समस्या और सुझाव दर्ज करें',
    subEn: 'Record a problem or suggestion',
  },
  {
    to: '/flowcharts',
    icon: Workflow,
    tile: 'bg-orange-100 text-orange-800',
    hover: 'hover:bg-orange-50 hover:text-orange-900',
    labelHi: 'प्रक्रिया चार्ट',
    labelEn: 'Process charts',
    subHi: 'प्रक्रिया फ्लो चार्ट',
    subEn: 'Process flow charts',
  },
  {
    to: '/delivery-management',
    icon: Truck,
    tile: 'bg-emerald-100 text-emerald-800',
    hover: 'hover:bg-emerald-50 hover:text-emerald-900',
    labelHi: 'सामग्री वितरण प्रबंधन (DMS)',
    labelEn: 'Delivery Management System',
    subHi: 'वितरण एवं आपूर्ति ट्रैकिंग',
    subEn: 'Delivery & supply tracking',
  },
];

export const Header: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [showLoginMenu, setShowLoginMenu] = useState(false);

  // Accessibility — shared with the screen-set catalogue at '/'
  const { fontSize, isDarkMode, setFontSize: handleFontSize, toggleDarkMode } = useAccessibility();

  const loginMenuRef = useRef<HTMLDivElement>(null);
  const [showLinksMenu, setShowLinksMenu] = useState(false);
  const linksMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (loginMenuRef.current && !loginMenuRef.current.contains(event.target as Node)) {
        setShowLoginMenu(false);
      }
      if (linksMenuRef.current && !linksMenuRef.current.contains(event.target as Node)) {
        setShowLinksMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Panels ported from the live screen set carry their own title and subtitle
  const routePanel = ROUTE_PANELS.find((panel) => location.pathname.startsWith(panel.prefix));

  // Dashboard routes represent active post-login sessions
  const isPostLoginDashboard =
    !!routePanel ||
    location.pathname.startsWith('/farmer') ||
    location.pathname.startsWith('/officer') ||
    location.pathname.startsWith('/district') ||
    location.pathname.startsWith('/cms');

  const handleLogout = () => {
    logout();
    navigate('/portal');
  };

  const toggleLoginMenu = () => {
    setShowLoginMenu((prev) => !prev);
    setShowLinksMenu(false);
  };

  const toggleLinksMenu = () => {
    setShowLinksMenu((prev) => !prev);
    setShowLoginMenu(false);
  };

  // Determine panel title based on route
  const isDistrict = location.pathname.startsWith('/district');
  const isOfficer = location.pathname.startsWith('/officer') || user?.role === 'officer';
  const panelTitle = routePanel
    ? t(routePanel.titleHi, routePanel.titleEn)
    : isDistrict
      ? t(
          'जिला पैनल — उप/सहायक संचालक उद्यानिकी',
          'District Panel — Dy. / Asst. Director Horticulture'
        )
      : isOfficer
        ? t(
            'SHDO पैनल — वरिष्ठ उद्यानिकी विकास अधिकारी',
            'SHDO Panel — Senior Horticulture Development Officer'
          )
        : location.pathname.startsWith('/cms')
          ? t('सीएमएस पैनल', 'CMS Panel')
          : t('कृषक पैनल', 'Farmer Panel');

  const panelSubtitle = routePanel
    ? t(routePanel.subtitleHi, routePanel.subtitleEn)
    : isDistrict
      ? t(
          'छिंदवाड़ा जिला · 11 विकासखंड · FY 2026-27',
          'Chhindwara district · 11 blocks · FY 2026-27'
        )
      : isOfficer
        ? t('विकासखंड सौंसर · जिला छिंदवाड़ा', 'Sausar block · Chhindwara district')
        : t('मध्यप्रदेश फार्मर्स सब्सिडी ट्रैकिंग सिस्टम', 'MP Farmers Subsidy Tracking System');

  // 1. RENDER DEDICATED DASHBOARD HEADER (Matching reference image)
  if (isPostLoginDashboard) {
    return (
      <header className="sticky top-0 z-40 w-full print:hidden">
        {/* Top Utility Line: Dark Navy Bar with Dept text & Accessibility Controls */}
        <div className="bg-[#07172c] text-white text-xs w-full">
          <div className="w-full px-4 sm:px-8 lg:px-10 py-1.5 flex items-center justify-between">
            {/* Left: Department Text */}
            <div className="flex items-center">
              <span className="font-medium text-slate-300 tracking-wide text-xs sm:text-[13px]">
                {t(
                  'मध्यप्रदेश शासन · उद्यानिकी एवं खाद्य प्रसंस्करण',
                  'Government of Madhya Pradesh · Horticulture & Food Processing'
                )}
              </span>
            </div>

            {/* Right: Accessibility Controls (A- A A+, Dark Mode) */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Font Size Adjusters */}
              <div className="flex items-center gap-2 text-slate-300 font-semibold text-xs mr-2">
                <button
                  type="button"
                  onClick={() => handleFontSize('sm')}
                  className={`hover:text-white transition px-1 cursor-pointer ${
                    fontSize === 'sm' ? 'text-sky-400 font-bold underline' : ''
                  }`}
                  title="Decrease Font Size"
                >
                  A-
                </button>
                <button
                  type="button"
                  onClick={() => handleFontSize('md')}
                  className={`hover:text-white transition px-1 cursor-pointer ${
                    fontSize === 'md' ? 'text-sky-400 font-bold underline' : ''
                  }`}
                  title="Default Font Size"
                >
                  A
                </button>
                <button
                  type="button"
                  onClick={() => handleFontSize('lg')}
                  className={`hover:text-white transition px-1 cursor-pointer ${
                    fontSize === 'lg' ? 'text-sky-400 font-bold underline' : ''
                  }`}
                  title="Increase Font Size"
                >
                  A+
                </button>
              </div>

              {/* Dark Mode Button */}
              <button
                type="button"
                onClick={toggleDarkMode}
                className={`px-3 py-0.5 rounded-md border border-slate-600/80 bg-[#07172c] text-slate-200 hover:border-slate-400 hover:text-white text-[11px] font-medium transition cursor-pointer ${
                  isDarkMode ? 'bg-[#0a4b8f] text-white border-sky-400' : ''
                }`}
              >
                {t('डार्क मोड', 'Dark Mode')}
              </button>
            </div>
          </div>
        </div>

        {/* Main Dashboard Header Bar (Cream background matching Screenshot) */}
        <div className="bg-[#fbf5ea] border-b border-[#ebdcc7] w-full px-4 sm:px-8 lg:px-10 py-2.5 sm:py-3 flex items-center justify-between gap-4">
          {/* Left: Official MP State Emblem Logo & Panel Title */}
          <Link
            to={
              isDistrict
                ? '/district'
                : isOfficer
                  ? '/officer'
                  : user?.role === 'vendor' || location.pathname.startsWith('/vendor')
                    ? '/vendor'
                    : '/farmer'
            }
            className="flex items-center gap-3 shrink-0 group"
          >
            <img
              src="./assets/images/mp-govt-logo.png"
              alt="Government of Madhya Pradesh Emblem"
              className="w-11 h-11 sm:w-12 sm:h-12 object-contain group-hover:scale-105 transition duration-200"
            />
            <div className="leading-tight">
              <h2 className="font-extrabold text-[#08284d] text-base sm:text-lg tracking-tight">
                {panelTitle}
              </h2>
              <p className="text-[11px] sm:text-xs text-[#8c7255] font-semibold mt-0.5">
                {panelSubtitle}
              </p>
            </div>
          </Link>

          {/* Center: Open Space */}
          <div className="flex-1" />

          {/* Far Right: Language Switcher, Notifications Pill, Sign Out Button */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* Language Switcher */}
            <div className="flex items-center gap-0.5 text-xs font-semibold bg-[#efe8d8] p-0.5 rounded-full border border-[#ded5bf]">
              <button
                type="button"
                onClick={() => setLanguage('hi')}
                className={`px-3 py-1 rounded-full transition cursor-pointer text-xs ${
                  language === 'hi'
                    ? 'bg-[#0a4b8f] text-white font-bold '
                    : 'text-slate-600 hover:text-slate-900 font-medium'
                }`}
              >
                हिन्दी
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 rounded-full transition cursor-pointer text-xs ${
                  language === 'en'
                    ? 'bg-[#0a4b8f] text-white font-bold '
                    : 'text-slate-600 hover:text-slate-900 font-medium'
                }`}
              >
                English
              </button>
            </div>

            {/* Notification Badge Pill: Gold bell + Red number count in pill container */}
            <div
              className="flex items-center gap-1.5 bg-[#fbf5ea] hover:bg-[#f5ebd6] border border-[#ded5bf] px-3 py-1 rounded-xl text-xs font-bold transition select-none cursor-pointer"
              title={
                isDistrict
                  ? t('9 नई सूचनाएं', '9 new notifications')
                  : isOfficer
                    ? t('14 नई सूचनाएं', '14 new alerts')
                    : t('3 नई सूचनाएं', '3 new notifications')
              }
            >
              <Bell className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
              <span className="text-red-600 font-extrabold">
                {isDistrict ? 9 : isOfficer ? 14 : 3}
              </span>
            </div>

            {/* Sign Out Button */}
            <button
              type="button"
              onClick={handleLogout}
              className="bg-[#fbf5ea] hover:bg-white text-slate-800 border border-[#ded5bf] hover:border-slate-400 font-bold text-xs sm:text-sm px-4 py-1 rounded-xl transition cursor-pointer"
              title={t('खाते से साइन आउट करें', 'Sign out of account')}
            >
              {t('साइन आउट', 'Sign Out')}
            </button>
          </div>
        </div>
      </header>
    );
  }

  // 2. RENDER PUBLIC PORTAL HEADER (For /portal and public screens)
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 w-full">
      {/* Main Branding Header Bar - Responsive Layout ensuring all buttons remain visible */}
      <div className="w-full px-3 sm:px-6 lg:px-8 xl:px-10 py-3 sm:py-4 lg:py-5 flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
        {/* Far Left: Official MP State Emblem Logo Image & Govt Text */}
        <Link to="/portal" className="flex items-center gap-2.5 sm:gap-3 shrink-0 group">
          <img
            src="./assets/images/mp-govt-logo.png"
            alt="Government of Madhya Pradesh Emblem"
            className="w-11 h-11 object-contain group-hover:scale-105 transition duration-200"
          />
          <div className="leading-tight">
            <h2 className="font-extrabold text-slate-900 text-xs sm:text-sm lg:text-base tracking-tight group-hover:text-emerald-800 transition">
              {t('मध्यप्रदेश शासन', 'Government of Madhya Pradesh')}
            </h2>
            <p className="text-[10px] sm:text-[11px] text-slate-500 font-medium mt-0.5">
              {t('उद्यानिकी एवं खाद्य प्रसंस्करण विभाग', 'Dept. of Horticulture & Food Processing')}
            </p>
          </div>
        </Link>

        {/* Center: MPFSTS Title & Tagline (Displayed on large desktop screens where ample space is available) */}
        <div className="hidden 2xl:flex flex-col items-center text-center px-2 shrink-0">
          <h1 className="text-xl font-black text-[#044a27] tracking-tight leading-none">
            {t('मध्यप्रदेश फार्मर्स सब्सिडी ट्रैकिंग सिस्टम', 'MP Farmers Subsidy Tracking System')}
          </h1>
          <div className="flex items-center gap-1 text-xs font-bold text-[#044a27] mt-1">
            <span>(MPFSTS)</span>
            <Sprout className="w-3.5 h-3.5 text-emerald-600" />
          </div>
          <p className="text-[11px] font-semibold text-[#044a27]/80 mt-1 space-x-2">
            <span>{t('पारदर्शिता', 'Transparency')}</span>
            <span>•</span>
            <span>{t('सुगमता', 'Simplicity')}</span>
            <span>•</span>
            <span>{t('समयबद्धता', 'Timeliness')}</span>
            <span>•</span>
            <span>{t('सुशासन', 'Good governance')}</span>
          </p>
        </div>

        {/* Far Right Actions & Official Department Mango Tree Logo */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 lg:gap-3 shrink-0">
          {/* Language Switcher */}
          <div className="flex items-center gap-1 text-[11px] sm:text-xs font-bold text-slate-600 shrink-0">
            <button
              onClick={() => setLanguage('hi')}
              className={`hover:text-emerald-800 transition cursor-pointer px-1 py-0.5 ${language === 'hi' ? 'text-emerald-800 underline font-black' : ''}`}
            >
              हिंदी
            </button>
            <span className="text-slate-300">|</span>
            <button
              onClick={() => setLanguage('en')}
              className={`hover:text-emerald-800 transition cursor-pointer px-1 py-0.5 ${language === 'en' ? 'text-emerald-800 underline font-black' : ''}`}
            >
              English
            </button>
          </div>

          {/* Important Links dropdown (Large Screens) */}
          <div ref={linksMenuRef} className="relative hidden 2xl:block shrink-0">
            <button
              type="button"
              onClick={toggleLinksMenu}
              aria-haspopup="menu"
              aria-expanded={showLinksMenu}
              className="flex items-center gap-1.5 bg-white hover:bg-emerald-50 text-emerald-800 text-xs font-bold px-3 py-1.5 rounded-full border border-emerald-600 transition cursor-pointer"
            >
              <div className="w-4 h-4 rounded bg-emerald-600 flex items-center justify-center text-white shrink-0">
                <CheckSquare className="w-3 h-3" />
              </div>
              <span>{t('महत्वपूर्ण लिंक', 'Important links')}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-emerald-700 transition-transform duration-200 ${showLinksMenu ? 'rotate-180' : ''}`}
              />
            </button>

            {showLinksMenu && (
              <div className={MENU_PANEL} role="menu">
                {IMPORTANT_LINKS.map((item) => {
                  const Icon = item.icon;
                  const body = (
                    <>
                      <div className={`${MENU_TILE} ${item.tile}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-bold text-[13.5px]">
                          {t(item.labelHi, item.labelEn)}
                        </div>
                        <div className="text-[11px] text-slate-500 font-medium">
                          {t(item.subHi, item.subEn)}
                        </div>
                      </div>
                    </>
                  );
                  return item.to ? (
                    <Link
                      key={item.labelEn}
                      to={item.to}
                      role="menuitem"
                      onClick={() => setShowLinksMenu(false)}
                      className={`${MENU_ITEM} ${item.hover}`}
                    >
                      {body}
                    </Link>
                  ) : (
                    <button
                      key={item.labelEn}
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setShowLinksMenu(false);
                        window.dispatchEvent(new Event('mpfsts:open-assistant'));
                      }}
                      className={`${MENU_ITEM} ${item.hover} w-full text-left cursor-pointer`}
                    >
                      {body}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Links Page Button (Desktop Screens) */}
          <Link
            to="/"
            className="hidden lg:flex items-center gap-1.5 bg-[#f5efe0] hover:bg-[#eae3d2] text-[#0c2b4c] border border-[#dcd4c0] font-bold text-xs sm:text-sm px-3 py-1.5 rounded-full transition shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#0c2b4c]" />
            <span>{t('लिंक पृष्ठ', 'Links Page')}</span>
          </Link>

          {/* LOGIN DROPDOWN (Click-only) — Always Visible */}
          <div className="relative shrink-0" ref={loginMenuRef}>
            <button
              type="button"
              onClick={toggleLoginMenu}
              className={`${MENU_BUTTON} bg-[#0b4d2a] hover:bg-[#07381e] text-white border-[#0b4d2a] hover:border-[#07381e]`}
              aria-expanded={showLoginMenu}
            >
              <div className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center text-white shrink-0">
                <User className="w-3 h-3" />
              </div>
              <span>{t('लॉगिन', 'Login')}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-white/80 transition-transform duration-200 ${showLoginMenu ? 'rotate-180' : ''}`}
              />
            </button>

            {showLoginMenu && (
              <div className={MENU_PANEL}>
                {/* 1. Farmer Login */}
                <Link
                  to="/auth#farmer"
                  onClick={() => setShowLoginMenu(false)}
                  className={`${MENU_ITEM} hover:bg-emerald-50 hover:text-emerald-900`}
                >
                  <div className={`${MENU_TILE} bg-emerald-100 text-emerald-800`}>
                    <User className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-[13.5px]">
                      {t('1. कृषक लॉगिन', '1. Farmer Login')}
                    </div>
                    <div className="text-[11px] text-slate-500 font-medium">
                      {t('मोबाइल / OTP / पासवर्ड', 'Mobile / OTP / Password')}
                    </div>
                  </div>
                </Link>

                <div className="border-t border-slate-100 my-1"></div>

                {/* 2. Block Officer Login (SHDO) */}
                <Link
                  to="/auth#shdo"
                  onClick={() => setShowLoginMenu(false)}
                  className={`${MENU_ITEM} hover:bg-amber-50 hover:text-amber-900`}
                >
                  <div className={`${MENU_TILE} bg-amber-100 text-amber-800`}>
                    <Landmark className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-[13.5px]">
                      {t('2. ब्लॉक अधिकारी लॉगिन (SHDO)', '2. Block Officer Login (SHDO)')}
                    </div>
                    <div className="text-[11px] text-slate-500 font-medium">
                      {t('वरिष्ठ उद्यानिकी विकास अधिकारी', 'Senior Horticulture Dev. Officer')}
                    </div>
                  </div>
                </Link>

                <div className="border-t border-slate-100 my-1"></div>

                {/* 3. District Officer Login (ADH / DDH) */}
                <Link
                  to="/auth#adh"
                  onClick={() => setShowLoginMenu(false)}
                  className={`${MENU_ITEM} hover:bg-sky-50 hover:text-sky-900`}
                >
                  <div className={`${MENU_TILE} bg-sky-100 text-sky-800`}>
                    <Landmark className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-[13.5px]">
                      {t(
                        '3. जिला अधिकारी लॉगिन (ADH / DDH)',
                        '3. ADH / DDH login — district level'
                      )}
                    </div>
                    <div className="text-[11px] text-slate-500 font-medium">
                      {t('उप / सहायक संचालक उद्यानिकी', 'Dy. / Asst. Director Horticulture')}
                    </div>
                  </div>
                </Link>

                <div className="border-t border-slate-100 my-1"></div>

                {/* 4. District Magistrate / Collector (DM) Login */}
                <Link
                  to="/dm"
                  onClick={() => setShowLoginMenu(false)}
                  className={`${MENU_ITEM} hover:bg-indigo-50 hover:text-indigo-900`}
                >
                  <div className={`${MENU_TILE} bg-indigo-100 text-indigo-800`}>
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-[13.5px]">
                      {t('4. जिला कलेक्टर / डीएम लॉगिन', '4. DM / Collector Login')}
                    </div>
                    <div className="text-[11px] text-slate-500 font-medium">
                      {t('जिला दंडाधिकारी / कलेक्टर', 'District Magistrate / Collector')}
                    </div>
                  </div>
                </Link>

                <div className="border-t border-slate-100 my-1"></div>

                {/* 5. Vendor Login */}
                <Link
                  to="/auth#vendor"
                  onClick={() => setShowLoginMenu(false)}
                  className={`${MENU_ITEM} hover:bg-blue-50 hover:text-blue-900`}
                >
                  <div className={`${MENU_TILE} bg-blue-100 text-blue-800`}>
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-[13.5px]">
                      {t('5. विक्रेता लॉगिन', '5. Vendor Login')}
                    </div>
                    <div className="text-[11px] text-slate-500 font-medium">
                      {t('डीलर एवं निर्माता', 'Dealers & Manufacturers')}
                    </div>
                  </div>
                </Link>

                <div className="border-t border-slate-100 my-1"></div>

                {/* 6. Admin / Directorate */}
                <Link
                  to="/admin"
                  onClick={() => setShowLoginMenu(false)}
                  className={`${MENU_ITEM} hover:bg-violet-50 hover:text-violet-900`}
                >
                  <div className={`${MENU_TILE} bg-violet-100 text-violet-800`}>
                    <CheckSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-[13.5px]">
                      {t('6. एडमिन / संचालनालय लॉगिन', '6. Admin / Directorate Login')}
                    </div>
                    <div className="text-[11px] text-slate-500 font-medium">
                      {t('पोर्टल प्रशासन एवं CMS', 'Portal Administration & CMS')}
                    </div>
                  </div>
                </Link>

                <div className="border-t border-slate-100 my-1"></div>

                {/* 7. Supermaster Login */}
                <Link
                  to="/supermaster"
                  onClick={() => setShowLoginMenu(false)}
                  className={`${MENU_ITEM} hover:bg-rose-50 hover:text-rose-900`}
                >
                  <div className={`${MENU_TILE} bg-rose-100 text-rose-800`}>
                    <KeyRound className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-[13.5px]">
                      {t('7. सुपर मास्टर लॉगिन', '7. Supermaster Login')}
                    </div>
                    <div className="text-[11px] text-slate-500 font-medium">
                      {t('लक्ष्य एवं मास्टर विन्यास', 'Target & master configuration')}
                    </div>
                  </div>
                </Link>
              </div>
            )}
          </div>

          {/* Far Right: Official Department Mango Tree Logo Image */}
          <img
            src="./assets/images/dept-mango-logo.png"
            alt="Horticulture & Food Processing Department Logo"
            className="hidden sm:block w-10 h-10 sm:w-11 sm:h-11 object-contain shrink-0 hover:scale-105 transition duration-200"
          />
        </div>
      </div>
    </header>
  );
};
