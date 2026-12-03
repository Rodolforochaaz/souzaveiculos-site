import { MotionConfig } from 'motion/react';
import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CookieBanner } from './components/CookieBanner';
import { Assistant } from './components/Assistant';
import { applySeo, seoFor } from './lib/seo';
import Home from './pages/Home';
import Estoque from './pages/Estoque';
import Carro from './pages/Carro';
import Financiamento from './pages/Financiamento';
import Avaliacao from './pages/Avaliacao';
import Comparar from './pages/Comparar';
import ALoja from './pages/ALoja';
import Contato from './pages/Contato';
import { Privacidade, Termos, Cookies } from './pages/Legal';
import Links from './pages/Links';
import NotFound from './pages/NotFound';
import { Loader } from './components/Loader';

function RouteEffects() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    applySeo(seoFor(pathname));
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);
  return null;
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:bg-silver focus:px-4 focus:py-2 focus:text-night">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">{children}</main>
      <Footer />
      <Assistant />
      <CookieBanner />
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Loader />
      <RouteEffects />
      <Routes>
        <Route path="/links" element={<Links />} />
        <Route path="/" element={<Shell><Home /></Shell>} />
        <Route path="/estoque" element={<Shell><Estoque /></Shell>} />
        <Route path="/estoque/:slug" element={<Shell><Carro /></Shell>} />
        <Route path="/financiamento" element={<Shell><Financiamento /></Shell>} />
        <Route path="/avaliacao" element={<Shell><Avaliacao /></Shell>} />
        <Route path="/comparar" element={<Shell><Comparar /></Shell>} />
        <Route path="/a-loja" element={<Shell><ALoja /></Shell>} />
        <Route path="/contato" element={<Shell><Contato /></Shell>} />
        <Route path="/privacidade" element={<Shell><Privacidade /></Shell>} />
        <Route path="/termos" element={<Shell><Termos /></Shell>} />
        <Route path="/cookies" element={<Shell><Cookies /></Shell>} />
        <Route path="*" element={<Shell><NotFound /></Shell>} />
      </Routes>
    </MotionConfig>
  );
}
