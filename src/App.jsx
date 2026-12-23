import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AmbedkarPage from './pages/AmbedkarPage';

function LanguageMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const isMarathi = pathname.startsWith('/mr');
    document.documentElement.lang = isMarathi ? 'mr' : 'en';
    document.title = isMarathi ? 'एक महानायक फाउंडेशन' : 'Ek Mahanayak Foundation';
  }, [pathname]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <LanguageMeta />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/mr" element={<HomePage />} />
        <Route path="/ambedkar" element={<AmbedkarPage />} />
        <Route path="/mr/ambedkar" element={<Navigate to="/mr#teaching" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
export default App;
