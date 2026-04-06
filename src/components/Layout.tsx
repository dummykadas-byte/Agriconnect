import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Leaf, Globe, User, PhoneCall } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();
  const location = useLocation();

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.marketplace'), path: '/marketplace' },
    { name: t('nav.services'), path: '/services' },
    { name: t('nav.insights'), path: '/insights' },
    { name: t('nav.contact'), path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-earth-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-earth-500 p-2 rounded-lg group-hover:bg-earth-600 transition-colors">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="font-heading font-bold text-xl tracking-tight text-earth-900">
                B PATIL <span className="text-earth-500">AGRICONNECT</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-earth-600 ${
                    location.pathname === link.path ? 'text-earth-600' : 'text-earth-800'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="hidden md:flex items-center gap-4">
              <button 
                onClick={toggleLanguage}
                className="flex items-center gap-1 text-sm font-medium text-earth-700 hover:text-earth-900 transition-colors"
                title="Toggle Language"
              >
                <Globe className="w-4 h-4" />
                {language}
              </button>
              <Link
                to="/login"
                className="flex items-center gap-2 text-sm font-medium text-earth-700 hover:text-earth-900 transition-colors"
              >
                <User className="w-4 h-4" />
                {t('nav.login')}
              </Link>
              <Link
                to="/register"
                className="bg-earth-500 hover:bg-earth-600 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors shadow-sm shadow-earth-500/20"
              >
                {t('nav.getStarted')}
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-earth-700 hover:text-earth-900"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-earth-100 bg-white overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block px-3 py-2 rounded-md text-base font-medium ${
                      location.pathname === link.path
                        ? 'bg-earth-50 text-earth-600'
                        : 'text-earth-800 hover:bg-earth-50 hover:text-earth-600'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="pt-4 mt-4 border-t border-earth-100 flex flex-col gap-3">
                  <button 
                    onClick={toggleLanguage}
                    className="flex items-center gap-2 px-3 py-2 text-base font-medium text-earth-800"
                  >
                    <Globe className="w-5 h-5" />
                    {t('nav.language')}: {language === 'EN' ? 'English' : 'ಕನ್ನಡ (Kannada)'}
                  </button>
                  <Link
                    to="/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-base font-medium text-earth-800"
                  >
                    <User className="w-5 h-5" />
                    {t('nav.login')}
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="bg-earth-500 text-white px-3 py-2 rounded-md text-base font-medium text-center"
                  >
                    {t('nav.getStarted')}
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-earth-900 text-earth-100 py-12 border-t border-earth-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <Link to="/" className="flex items-center gap-2 mb-4">
                <Leaf className="w-6 h-6 text-earth-400" />
                <span className="font-heading font-bold text-xl tracking-tight text-white">
                  B PATIL <span className="text-earth-400">AGRICONNECT</span>
                </span>
              </Link>
              <p className="text-earth-300 max-w-md mb-6">
                {t('footer.desc')}
              </p>
            </div>
            
            <div>
              <h3 className="font-heading font-semibold text-white mb-4">{t('footer.quickLinks')}</h3>
              <ul className="space-y-2">
                <li><Link to="/marketplace" className="text-earth-300 hover:text-white transition-colors">{t('nav.marketplace')}</Link></li>
                <li><Link to="/services" className="text-earth-300 hover:text-white transition-colors">{t('nav.services')}</Link></li>
                <li><Link to="/insights" className="text-earth-300 hover:text-white transition-colors">{t('nav.insights')}</Link></li>
                <li><Link to="/contact" className="text-earth-300 hover:text-white transition-colors">{t('nav.contact')}</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-heading font-semibold text-white mb-4">{t('footer.contact')}</h3>
              <ul className="space-y-2 text-earth-300">
                <li>123 Agri Hub, Tech Park</li>
                <li>Bangalore, Karnataka 560001</li>
                <li>support@bpatilagriconnect.com</li>
                <li>+91 98765 43210</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-earth-800 text-center text-earth-400 text-sm">
            <p>&copy; {new Date().getFullYear()} B PATIL AGRICONNECT. {t('footer.rights')}</p>
          </div>
        </div>
      </footer>

      {/* Floating Contact Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
        {/* WhatsApp Button */}
        <a
          href={`https://wa.me/919945126525?text=${encodeURIComponent('ನಮಸ್ಕಾರ, ಬಿ ಪಾಟೀಲ್ ಅಗ್ರಿಕನೆಕ್ಟ್ ಬಗ್ಗೆ ನನಗೆ ಹೆಚ್ಚಿನ ಮಾಹಿತಿ ಬೇಕಾಗಿದೆ')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#25D366]"
          aria-label="Contact on WhatsApp"
        >
          <svg viewBox="0 0 24 24" width="28" height="28" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="fill-current">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
          </svg>
        </a>
        
        {/* Phone Button */}
        <a
          href="tel:9945126525"
          className="w-14 h-14 bg-earth-600 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-earth-600"
          aria-label="Call Us"
        >
          <PhoneCall className="w-6 h-6" />
        </a>
      </div>
    </div>
  );
}
