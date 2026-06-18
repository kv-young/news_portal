import { useNavigate, useParams } from 'react-router';
import { fetchNewsById } from '../../api/fetchNews';
import { useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';

export default function NewsDetails() {
  const { id } = useParams();
  const { language } = useLanguage();
  const [newsItem, setNewsItem] = useState(null);
  const navigate = useNavigate();

  const translations = {
    ua: {
      loading: 'Завантаження...',
      back: '← Назад'
    },
    en: {
      loading: 'Loading...',
      back: '← Back'
    },
    de: {
      loading: 'Wird geladen...',
      back: '← Zurück'
    }
  };

  const t = translations[language];

  useEffect(() => {
    fetchNewsById(id).then(setNewsItem);
  }, [id]);

  if (!newsItem) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <p className="text-xl text-slate-600 animate-pulse">{t.loading}</p>
      </div>
    );
  }

  const { fields } = newsItem;

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <button
          onClick={() => navigate('/')}
          className="
            mb-6
            px-4
            py-2
            rounded-lg
            bg-slate-800
            text-white
            hover:bg-slate-700
            transition-colors
          "
        >
          {t.back}
        </button>

        <article
          className="
            bg-white
            rounded-2xl
            shadow-lg
            p-8
            border
            border-slate-200
          "
        >
          <h1 className="text-4xl font-bold text-slate-800 mb-6">
            {fields[`title_${language}`]}
          </h1>

          <p className="text-lg text-slate-600 leading-8">
            {fields[`description_${language}`]}
          </p>
        </article>
      </div>
    </div>
  );
}
