import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Layers, Cog, Package, Lightbulb, ChevronRight, Check } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const modules = [
  {
    id: 'material',
    icon: Layers,
    color: '#24b0d6',
    image: '/material-3d.jpg',
    items: ['material.item1', 'material.item2', 'material.item3'],
  },
  {
    id: 'processing',
    icon: Cog,
    color: '#a3c644',
    image: '/process-laser.jpg',
    items: ['processing.item1', 'processing.item2', 'processing.item3', 'processing.item4', 'processing.item5', 'processing.item6', 'processing.item7', 'processing.item8', 'processing.item9'],
  },
  {
    id: 'covering',
    icon: Package,
    color: '#24b0d6',
    image: '/process-covering.jpg',
    items: ['covering.item1', 'covering.item2', 'covering.item3', 'covering.item4'],
  },
  {
    id: 'lighting',
    icon: Lightbulb,
    color: '#a3c644',
    image: '/lighting-ambient.jpg',
    items: ['lighting.item1', 'lighting.item2', 'lighting.item3', 'lighting.item4'],
  },
];

const materialImages = [
  { src: '/material-3d.jpg', title: 'material.item1', descZh: '先进3D编织技术', descEn: 'Advanced 3D woven technology' },
  { src: '/material-leather.jpg', title: 'material.item2', descZh: '优质皮革与合成材料', descEn: 'Premium leather and synthetics' },
  { src: '/material-nonwoven.jpg', title: 'material.item3', descZh: '高性能无纺材料', descEn: 'High-performance non-woven materials' },
];

const processSteps = [
  { title: 'business.process.step1', desc: 'business.process.step1.desc' },
  { title: 'business.process.step2', desc: 'business.process.step2.desc' },
  { title: 'business.process.step3', desc: 'business.process.step3.desc' },
  { title: 'business.process.step4', desc: 'business.process.step4.desc' },
];

export default function Business() {
  const { t, language } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeModule, setActiveModule] = useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.business-hero',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out' }
      );

      gsap.fromTo('.module-card',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: 'expo.out',
          scrollTrigger: { trigger: '.modules-grid', start: 'top 80%' }
        }
      );

      gsap.fromTo('.material-showcase',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.6, ease: 'expo.out',
          scrollTrigger: { trigger: '.material-showcase', start: 'top 80%' }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="pt-24">
      {/* Hero */}
      <section className="business-hero relative py-20 md:py-32 bg-gradient-to-br from-[#f8fafc] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#24b0d6]/10 rounded-full mb-6">
              <span className="w-2 h-2 bg-[#24b0d6] rounded-full" />
              <span className="text-sm font-medium text-[#24b0d6]">{t('business.tag')}</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#222222] mb-6">
              {t('business.title')}
            </h1>
            <p className="text-lg md:text-xl text-[#666666]">
              {t('business.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Business Modules */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="modules-grid grid md:grid-cols-2 gap-8">
            {modules.map((module) => {
              const Icon = module.icon;
              const isActive = activeModule === module.id;

              return (
                <div
                  key={module.id}
                  className={`module-card group relative bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-500 ${
                    isActive ? 'shadow-2xl scale-[1.02] z-10' : 'hover:shadow-xl'
                  }`}
                  onMouseEnter={() => setActiveModule(module.id)}
                  onMouseLeave={() => setActiveModule(null)}
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={module.image}
                      alt={t(`${module.id}.title`)}
                      className={`w-full h-full object-cover transition-transform duration-700 ${isActive ? 'scale-110' : ''}`}
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent transition-opacity duration-300 ${isActive ? 'opacity-90' : 'opacity-70'}`} />
                    <div
                      className="absolute top-4 left-4 w-14 h-14 rounded-xl flex items-center justify-center backdrop-blur-sm"
                      style={{ backgroundColor: `${module.color}30` }}
                    >
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                  </div>

                  <div className="p-8">
                    <h2 className="text-2xl font-bold text-[#222222] mb-3">
                      {t(`${module.id}.title`)}
                    </h2>
                    <p className="text-[#666666] mb-6">
                      {t(`${module.id}.description`)}
                    </p>

                    <div className={`space-y-3 transition-all duration-500 ${isActive ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                      <div className="pt-4 border-t border-[#e5e5e5]">
                        <div className="grid grid-cols-2 gap-3">
                          {module.items.map((item, i) => (
                            <div key={i} className="flex items-center gap-2">
                              <Check className="w-4 h-4 text-[#24b0d6]" />
                              <span className="text-sm text-[#666666]">{t(item)}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className={`flex items-center gap-1 mt-6 text-sm font-medium transition-colors ${isActive ? 'text-[#24b0d6]' : 'text-[#666666]'}`}>
                      <span>{t('common.viewdetails')}</span>
                      <ChevronRight className={`w-4 h-4 transition-transform ${isActive ? 'translate-x-1' : ''}`} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Material Showcase */}
      <section className="material-showcase py-20 md:py-32 bg-gradient-to-b from-white to-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#222222] mb-4">
              {t('material.showcase.title')}
            </h2>
            <p className="text-lg text-[#666666] max-w-2xl mx-auto">
              {t('material.showcase.desc')}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {materialImages.map((item, index) => (
              <div key={index} className="group relative rounded-2xl overflow-hidden shadow-lg">
                <img
                  src={item.src}
                  alt={t(item.title)}
                  className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{t(item.title)}</h3>
                  <p className="text-white/80 text-sm">{language === 'zh' ? item.descZh : item.descEn}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Overview */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#222222] mb-4">{t('business.process.title')}</h2>
            <p className="text-lg text-[#666666] max-w-2xl mx-auto">
              {t('business.subtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <div key={index} className="relative text-center p-6">
                <div className="text-5xl font-bold text-[#24b0d6]/20 mb-4">0{index + 1}</div>
                <h3 className="text-lg font-bold text-[#222222] mb-2">{t(step.title)}</h3>
                <p className="text-sm text-[#666666]">{t(step.desc)}</p>
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-[#e5e5e5]" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
