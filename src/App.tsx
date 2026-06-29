import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { ToastProvider } from './context/ToastContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { FloatingButtons } from './components/FloatingButtons';
import { ScrollProgress } from './components/ScrollProgress';
import { Toaster } from './components/Toaster';
import { PageLoader } from './components/PageLoader';
import { HomePage } from './pages/HomePage';
import { NotFound } from './pages/NotFound';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const toggleTheme = () => setIsDark((p) => !p);

  if (loading) return <PageLoader />;

  return (
    <BrowserRouter>
      <ToastProvider>
        <CartProvider>
          <ScrollProgress />
          <Navbar toggleTheme={toggleTheme} isDark={isDark} />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
          <CartDrawer />
          <FloatingButtons />
          <Toaster />
        </CartProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
