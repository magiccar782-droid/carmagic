import { useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { InquiryModal } from './components/InquiryModal';
import { MobileFloatingContact } from './components/MobileFloatingContact';
import { SeoHead } from './components/SeoHead';
import { SparePart } from './data/catalog';
import { AboutPage } from './pages/AboutPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { BrandsPage } from './pages/BrandsPage';
import { CatalogPage } from './pages/CatalogPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { VinSearchPage } from './pages/VinSearchPage';
import { useRouter } from './router';

export default function App() {
  const { pathname, search } = useRouter();
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [inquiryTargetPart, setInquiryTargetPart] = useState<SparePart | null>(null);

  const prefilledVehicle = useMemo(() => {
    const p = new URLSearchParams(search);
    return [p.get('make'), p.get('model'), p.get('year'), p.get('engine')]
      .filter(Boolean)
      .join(' ');
  }, [search]);

  const openInquiryForPart = (part: SparePart | null) => {
    setInquiryTargetPart(part);
    setInquiryModalOpen(true);
  };

  const renderPage = () => {
    if (pathname === '/' || pathname === '') {
      return <HomePage onAskPrice={openInquiryForPart} />;
    }
    if (pathname === '/catalog') {
      return <CatalogPage onAskPrice={openInquiryForPart} />;
    }
    if (pathname.startsWith('/parts/')) {
      const partId = decodeURIComponent(pathname.slice('/parts/'.length));
      return <ProductDetailPage partId={partId} onAskPrice={openInquiryForPart} />;
    }
    if (pathname === '/brands') {
      return <BrandsPage />;
    }
    if (pathname === '/categories') {
      return <CategoriesPage />;
    }
    if (pathname === '/vin-search') {
      return <VinSearchPage />;
    }
    if (pathname === '/about') {
      return <AboutPage />;
    }
    if (pathname === '/contact') {
      return <ContactPage />;
    }
    if (pathname === '/privacy') {
      return <PrivacyPage />;
    }
    if (pathname === '/admin/login' || pathname === '/admin/login/') {
      return <AdminLoginPage />;
    }
    if (pathname === '/admin' || pathname.startsWith('/admin/')) {
      return <AdminDashboardPage />;
    }
    return <HomePage onAskPrice={openInquiryForPart} />;
  };

  return (
    <MotionConfig reducedMotion="user">
      <SeoHead />
      <div className="min-h-screen flex flex-col bg-[#0B0D10] text-[#FFFFFF] overflow-x-clip pb-16 md:pb-0">
        <Header />

        <main className="flex-1 min-w-0">{renderPage()}</main>

        <Footer />

        <MobileFloatingContact />

        <InquiryModal
          open={inquiryModalOpen}
          selectedPart={inquiryTargetPart}
          prefilledVehicle={prefilledVehicle}
          onClose={() => setInquiryModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
