import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, MapPin, Clock, ChevronDown, MessageCircle, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Helmet } from 'react-helmet-async';

const PHONE_NUMBER = "+90 544 784 70 90";
const PHONE_DISPLAY = "0544 784 70 90";
const WHATSAPP_LINK = "https://wa.me/905447847090";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showMobileCTA, setShowMobileCTA] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowMobileCTA(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    // Initial check
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const isHome = location.pathname === '/';

  const handleLogoClick = (e: React.MouseEvent) => {
    if (isHome) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-stone-50 selection:bg-brand-gold selection:text-white flex flex-col">
      <Helmet>
        <title>Urfa Sıra Gecesi | Tarihi Konakta Eşsiz Deneyim</title>
        <meta name="description" content="Şanlıurfa'nın tarihi dokusunda, unutulmaz lezzetler ve eşsiz türküler eşliğinde gerçek bir kültür şöleni. Hemen rezervasyon yapın." />
      </Helmet>

      {/* Navbar */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled || !isHome || isMobileMenuOpen ? 'bg-white/95 backdrop-blur-sm shadow-md py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Link to="/" onClick={handleLogoClick} className={`text-xl sm:text-2xl font-serif font-bold tracking-tight ${isScrolled || !isHome || isMobileMenuOpen ? 'text-brand-dark' : 'text-white'}`}>
              {location.pathname === '/otel' ? 'Urfa Butik Otel' : 'Urfa Sıra Gecesi'}
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            {isHome ? (
              <>
                <a href="#hakkimizda" className={`font-medium hover:text-brand-gold transition-colors ${isScrolled ? 'text-stone-600' : 'text-stone-200'}`}>Hakkımızda</a>
                <a href="#neler-var" className={`font-medium hover:text-brand-gold transition-colors ${isScrolled ? 'text-stone-600' : 'text-stone-200'}`}>Neler Var?</a>
                <a href="#menu" className={`font-medium hover:text-brand-gold transition-colors ${isScrolled ? 'text-stone-600' : 'text-stone-200'}`}>Menü</a>
                <a href="#galeri" className={`font-medium hover:text-brand-gold transition-colors ${isScrolled ? 'text-stone-600' : 'text-stone-200'}`}>Galeri</a>
                <a href="#yorumlar" className={`font-medium hover:text-brand-gold transition-colors ${isScrolled ? 'text-stone-600' : 'text-stone-200'}`}>Yorumlar</a>
              </>
            ) : (
              <>
                <Link to="/" className={`font-medium hover:text-brand-gold transition-colors text-stone-600`}>Ana Sayfa</Link>
              </>
            )}
            <Link to="/otel" className={`font-medium hover:text-brand-gold transition-colors ${isScrolled || !isHome ? 'text-stone-600' : 'text-stone-200'}`}>Konaklama</Link>
            <Link to="/blog" className={`font-medium hover:text-brand-gold transition-colors ${isScrolled || !isHome ? 'text-stone-600' : 'text-stone-200'}`}>Blog</Link>
            
            <a href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`} className="bg-brand-red hover:bg-red-800 text-white px-6 py-2.5 rounded-full font-semibold flex items-center gap-2 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
              <Phone className="w-4 h-4" />
              Rezervasyon Yap
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-3">
            <a href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`} className="bg-brand-red text-white p-2 rounded-full flex items-center justify-center shadow-lg">
              <Phone className="w-4 h-4" />
            </a>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-lg transition-colors ${isScrolled || !isHome || isMobileMenuOpen ? 'text-brand-dark hover:bg-stone-100' : 'text-white hover:bg-white/10'}`}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-stone-100 overflow-hidden"
            >
              <div className="px-4 py-6 flex flex-col gap-4">
                {isHome ? (
                  <>
                    <a href="#hakkimizda" onClick={handleNavClick} className="text-lg font-medium text-stone-600 hover:text-brand-red">Hakkımızda</a>
                    <a href="#neler-var" onClick={handleNavClick} className="text-lg font-medium text-stone-600 hover:text-brand-red">Neler Var?</a>
                    <a href="#menu" onClick={handleNavClick} className="text-lg font-medium text-stone-600 hover:text-brand-red">Menü</a>
                    <a href="#galeri" onClick={handleNavClick} className="text-lg font-medium text-stone-600 hover:text-brand-red">Galeri</a>
                    <a href="#yorumlar" onClick={handleNavClick} className="text-lg font-medium text-stone-600 hover:text-brand-red">Yorumlar</a>
                  </>
                ) : (
                  <Link to="/" onClick={handleNavClick} className="text-lg font-medium text-stone-600 hover:text-brand-red">Ana Sayfa</Link>
                )}
                <Link to="/otel" onClick={handleNavClick} className="text-lg font-medium text-stone-600 hover:text-brand-red">Konaklama</Link>
                <Link to="/blog" onClick={handleNavClick} className="text-lg font-medium text-stone-600 hover:text-brand-red">Blog</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-brand-dark text-stone-300 py-12 border-t-4 border-brand-red">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-10">
            <div>
              <h3 className="text-2xl font-serif font-bold text-white mb-4">Urfa Sıra Gecesi</h3>
              <p className="mb-6">Şanlıurfa'nın tarihi dokusunda, unutulmaz lezzetler ve eşsiz türküler eşliğinde gerçek bir kültür şöleni.</p>
              <div className="flex gap-4">
                {/* Social placeholders */}
                <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-brand-red transition-colors cursor-pointer">
                  <span className="sr-only">Instagram</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" /></svg>
                </div>
                <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-brand-red transition-colors cursor-pointer">
                  <span className="sr-only">Facebook</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-bold text-white mb-4">İletişim Bilgileri</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                  <span>Camikebir 1351. Sokak No:3<br/>Eyyübiye / Şanlıurfa</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-brand-gold shrink-0" />
                  <a href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`} className="hover:text-white transition-colors">{PHONE_DISPLAY}</a>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-brand-gold shrink-0" />
                  <span>Her Gün: 19:00 - 23:30</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold text-white mb-4">Konum</h4>
              <div className="w-full h-40 bg-stone-800 rounded-lg overflow-hidden relative">
                {/* Placeholder for map */}
                <div className="absolute inset-0 flex items-center justify-center bg-stone-800 border border-stone-700">
                  <div className="text-center">
                    <MapPin className="w-8 h-8 text-stone-500 mx-auto mb-2" />
                    <span className="text-sm text-stone-400">Google Haritalar Görünümü</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-stone-800 mt-12 pt-8 text-center text-sm text-stone-500 flex flex-col md:flex-row justify-between items-center gap-4">
            <p>&copy; {new Date().getFullYear()} urfasiragecesi.com.tr - Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky CTA */}
      <AnimatePresence>
        {showMobileCTA && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
            className="md:hidden fixed bottom-0 left-0 right-0 p-3 bg-white border-t border-stone-200 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] z-50 flex gap-2"
          >
            <a href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`} className="flex-1 bg-brand-red text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2">
              <Phone className="w-5 h-5" />
              Hemen Ara
            </a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex-1 bg-[#25D366] text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2">
              <MessageCircle className="w-5 h-5" />
              WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Spacer for mobile sticky CTA */}
      <div className="h-20 md:hidden"></div>
    </div>
  );
}
