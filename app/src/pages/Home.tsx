import { useEffect, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { ArrowRight, Play, ChevronRight, Layers, Cog, Package, Lightbulb } from 'lucide-react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const businessModules = [
  { id: 'material', icon: Layers, title: 'material.title', desc: 'material.description', color: '#24b0d6' },
  { id: 'processing', icon: Cog, title: 'processing.title', desc: 'processing.description', color: '#a3c644' },
  { id: 'covering', icon: Package, title: 'covering.title', desc: 'covering.description', color: '#24b0d6' },
  { id: 'lighting', icon: Lightbulb, title: 'lighting.title', desc: 'lighting.description', color: '#a3c644' },
];

export default function Home() {
  const { t } = useLanguage();
  const heroRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-title-line',
        { y: 100, opacity: 0, rotateX: -90 },
        { y: 0, opacity: 1, rotateX: 0, duration: 0.8, stagger: 0.15, ease: 'expo.out', delay: 0.3 }
      );

      gsap.fromTo('.hero-subtitle',
        { opacity: 0, filter: 'blur(10px)' },
        { opacity: 1, filter: 'blur(0px)', duration: 0.6, ease: 'power2.out', delay: 0.8 }
      );

      gsap.fromTo('.hero-cta',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'expo.out', delay: 1 }
      );

      gsap.fromTo(imageRef.current,
        { opacity: 0, x: 100, rotateY: 45 },
        { opacity: 1, x: 0, rotateY: 0, duration: 1, ease: 'expo.out', delay: 0.5 }
      );

      gsap.to(imageRef.current, {
        y: -15,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

      gsap.fromTo('.about-preview',
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.6, ease: 'expo.out',
          scrollTrigger: { trigger: '.about-preview', start: 'top 80%' }
        }
      );

      gsap.fromTo('.business-card',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'expo.out',
          scrollTrigger: { trigger: '.business-preview', start: 'top 80%' }
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={heroRef}>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#f0f0f0] via-white to-[#e8f4f8]">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 20% 80%, rgba(36, 176, 214, 0.1) 0%, transparent 50%),
                             radial-gradient(circle at 80% 20%, rgba(163, 198, 68, 0.1) 0%, transparent 50%)`
          }} />
        </div>

        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-[#24b0d6]/20 to-transparent transform rotate-12" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-2 perspective-1000">
                <div className="overflow-hidden">
                  <h1 className="hero-title-line text-4xl sm:text-5xl md:text-6xl font-bold text-[#222222] leading-tight">
                    {t('hero.title1')}
                  </h1>
                </div>
                <div className="overflow-hidden">
                  <h1 className="hero-title-line text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
                    <span className="gradient-text">{t('hero.title2')}</span>
                  </h1>
                </div>
                <div className="overflow-hidden">
                  <h1 className="hero-title-line text-4xl sm:text-5xl md:text-6xl font-bold text-[#222222] leading-tight">
                    {t('hero.title3')}
                  </h1>
                </div>
              </div>

              <p className="hero-subtitle text-lg md:text-xl text-[#666666] max-w-lg leading-relaxed">
                {t('hero.subtitle')}
              </p>

              <div className="flex flex-wrap gap-4">
                <Link to="/business" className="hero-cta btn-primary group">
                  {t('hero.cta.primary')}
                  <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link to="/factory" className="hero-cta inline-flex items-center justify-center px-6 py-3 border-2 border-[#24b0d6] text-[#24b0d6] font-semibold rounded-lg hover:bg-[#24b0d6] hover:text-white transition-all duration-300">
                  <Play className="mr-2 w-5 h-5" />
                  {t('hero.cta.secondary')}
                </Link>
              </div>

              <div className="hero-cta flex gap-8 pt-8 border-t border-[#e5e5e5]">
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-[#24b0d6]">7+</div>
                  <div className="text-sm text-[#666666]">{t('about.stat1')}</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-[#24b0d6]">50+</div>
                  <div className="text-sm text-[#666666]">{t('about.stat2')}</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-[#a3c644]">ISO</div>
                  <div className="text-sm text-[#666666]">{t('about.stat3')}</div>
                </div>
              </div>
            </div>

            <div ref={imageRef} className="relative perspective-1000 hidden lg:block">
              <div className="relative preserve-3d">
                <img src="/hero-product.png" alt="Automotive Interior" className="w-full max-w-lg mx-auto drop-shadow-2xl" />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#24b0d6]/20 to-transparent rounded-3xl blur-3xl -z-10" />
              </div>

              <div className="absolute -left-4 top-1/4 bg-white rounded-xl shadow-lg p-4 animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#24b0d6]/10 rounded-lg flex items-center justify-center">
                    <span className="text-[#24b0d6] text-lg">✓</span>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#222222]">Premium Quality</div>
                    <div className="text-xs text-[#666666]">ISO Certified</div>
                  </div>
                </div>
              </div>

              <div className="absolute -right-4 bottom-1/4 bg-white rounded-xl shadow-lg p-4 animate-float animation-delay-300">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#a3c644]/10 rounded-lg flex items-center justify-center">
                    <span className="text-[#a3c644] text-lg">★</span>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#222222]">Innovation</div>
                    <div className="text-xs text-[#666666]">Patented Tech</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:block">
          <div className="w-6 h-10 border-2 border-[#24b0d6]/30 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-[#24b0d6] rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="about-preview py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#24b0d6]/10 rounded-full">
                <span className="w-2 h-2 bg-[#24b0d6] rounded-full" />
                <span className="text-sm font-medium text-[#24b0d6]">{t('about.tag')}</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#222222]">
                {t('about.title')}
              </h2>
              <p className="text-lg text-[#666666] leading-relaxed">
                {t('about.description')}
              </p>
              <Link to="/about" className="btn-primary group inline-flex">
                {t('about.cta')}
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img src="/about-team.jpg" alt="Suntong Team" className="w-full h-auto object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Business Preview */}
      <section className="business-preview py-20 md:py-32 bg-gradient-to-b from-white to-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#24b0d6]/10 rounded-full mb-6">
              <span className="w-2 h-2 bg-[#24b0d6] rounded-full" />
              <span className="text-sm font-medium text-[#24b0d6]">{t('business.tag')}</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#222222] mb-4">
              {t('business.title')}
            </h2>
            <p className="text-lg text-[#666666] max-w-2xl mx-auto">
              {t('business.subtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {businessModules.map((module) => {
              const Icon = module.icon;
              return (
                <Link
                  key={module.id}
                  to="/business"
                  className="business-card group bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                >
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                    style={{ backgroundColor: `${module.color}15` }}
                  >
                    <Icon className="w-7 h-7" style={{ color: module.color }} />
                  </div>
                  <h3 className="text-xl font-bold text-[#222222] mb-2">{t(module.title)}</h3>
                  <p className="text-sm text-[#666666] mb-4">{t(module.desc)}</p>
                  <div className="flex items-center gap-1 text-sm font-medium text-[#24b0d6]">
                    <span>{t('common.learnmore')}</span>
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#24b0d6] to-[#1a9bc4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {t('contact.title')}
          </h2>
          <p className="text-lg text-white/80 mb-8">
            {t('contact.subtitle')}
          </p>
          <Link to="/contact" className="inline-flex items-center justify-center px-8 py-4 bg-white text-[#24b0d6] font-bold rounded-lg hover:bg-gray-100 transition-all duration-300 shadow-lg">
            {t('contact.tag')}
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
