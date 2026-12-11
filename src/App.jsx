import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ContentProvider } from './content/ContentProvider.jsx';
import Header from './components/layout/Header.jsx';
import HeaderMedia from './components/layout/HeaderMedia.jsx';
import Footer from './components/layout/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import FaqPage from './pages/FaqPage.jsx';
import ContactPage from './pages/ContactPage.jsx';

export default function App() {
  return (
    <ContentProvider>
      <BrowserRouter>
        <HeaderMedia />
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </ContentProvider>
  );
}
