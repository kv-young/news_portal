import { useLanguage } from '../../context/LanguageContext';

export default function Navbar() {
  const { language, setLanguage } = useLanguage();

  const buttonClass = (lang) =>
    `cursor-pointer px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
      language === lang
        ? 'bg-cyan-500 text-white shadow-lg scale-105'
        : 'bg-slate-700 text-slate-200 hover:bg-slate-600'
    }`;

  return (
    <nav className="sticky top-0 z-50 flex justify-end items-center gap-3 px-6 py-4 bg-linear-to-r from-slate-900 to-slate-800 shadow-xl">
      <button onClick={() => setLanguage('ua')} className={buttonClass('ua')}>
        🇺🇦 Українська
      </button>

      <button onClick={() => setLanguage('en')} className={buttonClass('en')}>
        🇬🇧 English
      </button>

      <button onClick={() => setLanguage('de')} className={buttonClass('de')}>
        🇩🇪 Deutsch
      </button>
    </nav>
  );
}
