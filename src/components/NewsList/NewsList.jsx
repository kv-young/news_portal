import { useNavigate } from 'react-router';
import { fetchNews } from '../../api/fetchNews';
import { useLanguage } from '../../context/LanguageContext';
import { useEffect, useState } from 'react';

export default function NewsList() {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const [news, setNews] = useState([]);

  useEffect(() => {
    fetchNews().then(setNews);
  }, []);

  const title =
    {
      ua: 'Новини',
      en: 'News',
      de: 'Neuigkeiten'
    }[language] || 'Новини';

  const getTitle = (el) => el.fields[`title_${language}`] || 'No title';
  const getDesc = (el) => el.fields[`description_${language}`] || '';

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-slate-800 mb-8 text-center">
          {title}
        </h1>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {news.map((item) => (
            <div
              key={item.id}
              onClick={() => navigate(`/news/${item.id}`)}
              className="
                bg-white
                rounded-2xl
                p-6
                shadow-md
                cursor-pointer
                transition-all
                duration-300
                hover:shadow-xl
                hover:-translate-y-1
                border border-slate-200
              "
            >
              <h2 className="text-xl font-semibold text-slate-800 mb-3">
                {getTitle(item)}
              </h2>

              <p className="text-slate-600 leading-relaxed">{getDesc(item)}</p>

              <div className="mt-4 text-cyan-600 font-medium">→</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
