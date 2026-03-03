import { Link } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import { Linkedin, MessageCircle } from 'lucide-react';

const quickLinks = [
  { key: 'nav.home', href: '/' },
  { key: 'nav.about', href: '/about' },
  { key: 'nav.business', href: '/business' },
  { key: 'nav.factory', href: '/factory' },
  { key: 'nav.news', href: '/news' },
  { key: 'nav.contact', href: '/contact' },
];

const businessLinks = [
  { key: 'material.title', href: '/business' },
  { key: 'processing.title', href: '/business' },
  { key: 'covering.title', href: '/business' },
  { key: 'lighting.title', href: '/business' },
];

export default function Footer() {
  const { t, language } = useLanguage();

  return (
    <footer className="bg-[#222222] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <img 
                src="/logo-blue.png" 
                alt="Fir Tung Logo" 
                className="h-14 w-auto"
              />
            </Link>
            <p className="text-gray-400 mb-6">
              {t('footer.slogan')}
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#24b0d6] transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#24b0d6] transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-6">{t('footer.quicklinks')}</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.key}>
                  <Link
                    to={link.href}
                    className="text-gray-400 hover:text-[#24b0d6] transition-colors"
                  >
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Business */}
          <div>
            <h3 className="font-bold text-lg mb-6">{t('footer.business')}</h3>
            <ul className="space-y-3">
              {businessLinks.map((link) => (
                <li key={link.key}>
                  <Link
                    to={link.href}
                    className="text-gray-400 hover:text-[#24b0d6] transition-colors"
                  >
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-6">{t('footer.contact')}</h3>
            <ul className="space-y-4 text-gray-400">
              <li>
                <span className="block text-sm text-gray-500">{t('contact.info.address')}</span>
                {language === 'zh' ? '江苏省太仓市璜泾镇宝湾太仓璜泾产业园7号楼' : 'Building 7, Baowan Taicang Huangjing Industrial Park, Huangjing Town, Taicang City, Jiangsu Province, China'}
              </li>
              <li>
                <span className="block text-sm text-gray-500">{t('contact.info.phone')}</span>
                +86 512 53982818
              </li>
              <li>
                <span className="block text-sm text-gray-500">{t('contact.info.email')}</span>
                info@firtung.com
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © 2024 {language === 'zh' ? '苏州杉桐汽车内饰材料有限公司' : 'Suzhou Shantong Automotive Interior Materials Co., Ltd.'} {t('footer.copyright')}
            </p>
            <div className="flex gap-6 text-sm">
              <button className="text-gray-400 hover:text-[#24b0d6] transition-colors">
                {t('footer.privacy')}
              </button>
              <button className="text-gray-400 hover:text-[#24b0d6] transition-colors">
                {t('footer.terms')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
