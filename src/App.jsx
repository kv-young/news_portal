import Navbar from './components/Navbar/Navbar';
import { LanguageContext } from './context/LanguageContext';
import NewsList from './components/NewsList/NewsList';
import { Routes, Route } from 'react-router';
import NewsDetails from './components/NewsDetails/NewsDetails';
import { useState } from 'react';
import "./app.css"

export default function App() {
  const [language, setLanguage] = useState('ua');
  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      <Navbar />
      <Routes>
        <Route path="/" element={<NewsList />} />
        <Route path="/news/:id" element={<NewsDetails />} />
      </Routes>
    </LanguageContext.Provider>
  );
}
