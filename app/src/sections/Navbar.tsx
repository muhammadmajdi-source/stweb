import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import { Menu, X, Phone, Mail, Globe } from 'lucide-react';

const navItems = [
  { key: 'nav.home', href: '/' },
  { key: 'nav.about', href: '/about' },
  { key: 'nav.business', href: '/business' },
  { key: 'nav.factory', href: '/factory' },
  { key: 'nav.news', href: '/news' },
  { key: 'nav.contact', href: '/contact' },
];

export default function Navbar() {
  const { t, language, setLanguage } = useLanguage();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Top Info Bar */}
      <div className={`fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-[#24b0d6] to-[#1a9bc4] text-white transition-transform duration-300 ${isScrolled ? '-translate-y-full' : 'translate-y-0'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-10 text-sm">
            <div className="flex items-center gap-6">
              <a href="tel:+8651253982818" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                <Phone className="w-4 h-4" />
                <span className="hidden sm:inline">+86 512 53982818</span>
              </a>
              <a href="mailto:info@firtung.com" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                <Mail className="w-4 h-4" />
                <span className="hidden sm:inline">info@firtung.com</span>
              </a>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setLanguage(language === 'zh' ? 'en' : 'zh')}
                className="flex items-center gap-1 hover:opacity-80 transition-opacity"
              >
                <Globe className="w-4 h-4" />
                <span>{language === 'zh' ? 'EN' : '中文'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className={`fixed left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'top-0' : 'top-10'}`}>
        <div className={`transition-all duration-300 ${isScrolled ? 'glass-effect shadow-lg' : 'bg-transparent'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16 md:h-20">
              {/* Logo */}
              <Link to="/" className="flex items-center gap-3">
                <img 
                  src="/logo.gif" 
                  alt="Fir Tung Logo" 
                  className="h-10 w-auto"
                />
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden lg:flex items-center gap-8">
                {navItems.map((item) => (
                  <Link
                    key={item.key}
                    to={item.href}
                    className={`relative text-sm font-medium transition-colors group ${
                      isActive(item.href) ? 'text-[#24b0d6]' : 'text-[#222222] hover:text-[#24b0d6]'
                    }`}
                  >
                    {t(item.key)}
                    <span className={`absolute -bottom-1 left-0 h-0.5 bg-[#24b0d6] transition-all duration-300 ${
                      isActive(item.href) ? 'w-full' : 'w-0 group-hover:w-full'
                    }`} />
                  </Link>
                ))}
              </div>

              {/* Language Switcher (Desktop) */}
              <div className="hidden lg:flex items-center gap-2">
                <button
                  onClick={() => setLanguage('zh')}
                  className={`px-3 py-1 text-sm rounded transition-all ${language === 'zh' ? 'bg-[#24b0d6] text-white' : 'text-[#666666] hover:text-[#24b0d6]'}`}
                >
                  中文
                </button>
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-3 py-1 text-sm rounded transition-all ${language === 'en' ? 'bg-[#24b0d6] text-white' : 'text-[#666666] hover:text-[#24b0d6]'}`}
                >
                  EN
                </button>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-[#222222] hover:text-[#24b0d6] transition-colors"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden transition-all duration-300 ${isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
          <div className="glass-effect border-t border-gray-100">
            <div className="px-4 py-4 space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  to={item.href}
                  className={`block w-full text-left px-4 py-3 rounded-lg transition-all ${
                    isActive(item.href)
                      ? 'text-[#24b0d6] bg-[#24b0d6]/10'
                      : 'text-[#222222] hover:text-[#24b0d6] hover:bg-[#24b0d6]/5'
                  }`}
                >
                  {t(item.key)}
                </Link>
              ))}
              <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
                <button
                  onClick={() => setLanguage('zh')}
                  className={`flex-1 px-4 py-2 text-sm rounded-lg transition-all ${language === 'zh' ? 'bg-[#24b0d6] text-white' : 'bg-gray-100 text-[#666666]'}`}
                >
                  中文
                </button>
                <button
                  onClick={() => setLanguage('en')}
                  className={`flex-1 px-4 py-2 text-sm rounded-lg transition-all ${language === 'en' ? 'bg-[#24b0d6] text-white' : 'bg-gray-100 text-[#666666]'}`}
                >
                  English
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
