import { useEffect, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { CheckCircle, Target, Lightbulb, Shield } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const values = [
  {
    icon: Target,
    titleKey: 'about.values.precision',
    descKey: 'about.values.precision.desc',
    color: '#24b0d6',
  },
  {
    icon: Lightbulb,
    titleKey: 'about.values.innovation',
    descKey: 'about.values.innovation.desc',
    color: '#a3c644',
  },
  {
    icon: Shield,
    titleKey: 'about.values.quality',
    descKey: 'about.values.quality.desc',
    color: '#24b0d6',
  },
];

const milestones = [
  { year: '2017', eventZh: '公司成立', eventEn: 'Company Founded' },
  { year: '2019', eventZh: 'ISO 9001认证', eventEn: 'ISO 9001 Certification' },
  { year: '2020', eventZh: '拓展国际市场', eventEn: 'Expanded to International Markets' },
  { year: '2022', eventZh: '新生产基地', eventEn: 'New Production Facility' },
  { year: '2023', eventZh: 'IATF 16949认证', eventEn: 'IATF 16949 Certification' },
  { year: '2024', eventZh: '50+全球客户', eventEn: '50+ Global Clients' },
];

export default function About() {
  const { t, language } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.about-hero-content',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out' }
      );

      gsap.fromTo('.about-section',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.6, stagger: 0.2, ease: 'expo.out',
          scrollTrigger: { trigger: '.about-sections', start: 'top 80%' }
        }
      );

      gsap.fromTo('.milestone-item',
        { x: -30, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'expo.out',
          scrollTrigger: { trigger: '.milestones', start: 'top 80%' }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="pt-24">
      {/* Hero */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-[#f8fafc] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="about-hero-content text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#24b0d6]/10 rounded-full mb-6">
              <span className="w-2 h-2 bg-[#24b0d6] rounded-full" />
              <span className="text-sm font-medium text-[#24b0d6]">{t('about.tag')}</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#222222] mb-6">
              {t('about.title')}
            </h1>
            <p className="text-lg md:text-xl text-[#666666] leading-relaxed">
              {t('about.description')}
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-[#24b0d6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">7+</div>
              <div className="text-white/80">{t('about.stat1')}</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">50+</div>
              <div className="text-white/80">{t('about.stat2')}</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">50,000+</div>
              <div className="text-white/80">㎡ {t('factory.capacity.area')}</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">200+</div>
              <div className="text-white/80">{t('factory.capacity.lines')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="about-sections py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="about-section">
              <img src="/about-team.jpg" alt="Our Team" className="rounded-2xl shadow-xl w-full" />
            </div>
            <div className="about-section space-y-6">
              <h2 className="text-3xl font-bold text-[#222222]">{t('about.story.title')}</h2>
              <p className="text-[#666666] leading-relaxed">
                {t('about.story.p1')}
              </p>
              <p className="text-[#666666] leading-relaxed">
                {t('about.story.p2')}
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-[#24b0d6]" />
                  <span className="text-[#666666]">ISO 9001</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-[#24b0d6]" />
                  <span className="text-[#666666]">IATF 16949</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-[#24b0d6]" />
                  <span className="text-[#666666]">ISO 14001</span>
                </div>
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="about-section mb-20">
            <h2 className="text-3xl font-bold text-[#222222] text-center mb-12">{t('about.values.title')}</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div key={index} className="text-center p-8 bg-[#f8fafc] rounded-2xl hover:shadow-lg transition-all duration-300">
                    <div
                      className="w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-6"
                      style={{ backgroundColor: `${value.color}15` }}
                    >
                      <Icon className="w-8 h-8" style={{ color: value.color }} />
                    </div>
                    <h3 className="text-xl font-bold text-[#222222] mb-3">{t(value.titleKey)}</h3>
                    <p className="text-[#666666]">{t(value.descKey)}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Milestones */}
          <div className="about-section">
            <h2 className="text-3xl font-bold text-[#222222] text-center mb-12">{t('about.journey.title')}</h2>
            <div className="milestones relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-[#e5e5e5] hidden md:block" />
              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <div
                    key={index}
                    className={`milestone-item flex items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  >
                    <div className="flex-1 text-center md:text-right">
                      <div className={`inline-block p-6 bg-white rounded-xl shadow-lg border-2 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                        <div className="text-2xl font-bold text-[#24b0d6]">{milestone.year}</div>
                        <div className="text-[#666666]">{language === 'zh' ? milestone.eventZh : milestone.eventEn}</div>
                      </div>
                    </div>
                    <div className="w-4 h-4 bg-[#24b0d6] rounded-full border-4 border-white shadow-lg z-10 hidden md:block" />
                    <div className="flex-1 hidden md:block" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
