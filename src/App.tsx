import { useCallback, useEffect, useState } from 'react';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PageRoute } from './data/riddhiData';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { WorksPage } from './pages/WorksPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [pendingHash, setPendingHash] = useState<string | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [preselectedService, setPreselectedService] = useState<string | null>(null);

  const handleNavigate = useCallback((page: PageRoute, hash?: string) => {
    setCurrentPage(page);
    if (hash) {
      setPendingHash(hash);
    } else {
      setPendingHash(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    if (!pendingHash) return;
    const timer = window.setTimeout(() => {
      const target = document.getElementById(pendingHash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
      setPendingHash(null);
    }, 60);
    return () => window.clearTimeout(timer);
  }, [currentPage, pendingHash]);

  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-background font-body">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectProject={(projectId) => setSelectedProjectId(projectId)}
          />
        )}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'services' && (
          <ServicesPage
            onNavigate={handleNavigate}
            onSelectServiceInquiry={(serviceTitle) => setPreselectedService(serviceTitle)}
          />
        )}
        {currentPage === 'works' && (
          <WorksPage
            onNavigate={handleNavigate}
            initialProjectId={selectedProjectId}
            onClearInitialProject={() => setSelectedProjectId(null)}
          />
        )}
        {currentPage === 'contact' && (
          <ContactPage preselectedService={preselectedService} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
      <FloatingWhatsApp />
    </div>
  );
}
