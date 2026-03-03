import { useEffect, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Factory, FlaskConical, CheckCircle, Play, Users, Settings, Award } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const facilities = [
  {
    icon: Factory,
    title: 'Production Workshop',
    titleZh: '生产车间',
    desc: '50,000+ ㎡ facility with 200+ automated production lines',
    descZh: '50,000+平方米设施，200+自动化生产线',
    color: '#24b0d6',
  },
  {
    icon: FlaskConical,
    title: 'R&D Center',
    titleZh: '研发中心',
    desc: 'State-of-the-art research and development laboratory',
    descZh: '最先进的研发实验室',
    color: '#a3c644',
  },
  {
    icon: Settings,
    title: 'Quality Lab',
    titleZh: '质量实验室',
    desc: 'Complete testing equipment for material analysis',
    descZh: '完整的材料分析测试设备',
    color: '#24b0d6',
  },
  {
    icon: Users,
    title: 'Training Center',
    titleZh: '培训中心',
    desc: 'Continuous skill development for our workforce',
    descZh: '员工持续技能发展',
    color: '#a3c644',
  },
];

const certifications = [
  'ISO 9001',
  'IATF 16949',
  'ISO 14001',
  'ISO 45001',
];

const qcItems = [
  { zh: '进料检验', en: 'Incoming Material Inspection' },
  { zh: '过程质量控制', en: 'In-Process Quality Control' },
  { zh: '最终产品测试', en: 'Final Product Testing' },
  { zh: '完整追溯系统', en: 'Complete Traceability System' },
  { zh: '定期设备校准', en: 'Regular Equipment Calibration' },
];

export default function FactoryTour() {
  const { t, language } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.factory-hero',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out' }
      );

      gsap.fromTo('.factory-image',
        { x: -50, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 0.7, ease: 'expo.out',
          scrollTrigger: { trigger: '.factory-showcase', start: 'top 80%' }
        }
      );

      gsap.fromTo('.facility-card',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'expo.out',
          scrollTrigger: { trigger: '.facilities-grid', start: 'top 80%' }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="pt-24">
      {/* Hero */}
      <section className="factory-hero relative py-20 md:py-32 bg-gradient-to-br from-[#f8fafc] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#24b0d6]/10 rounded-full mb-6">
              <Factory className="w-4 h-4 text-[#24b0d6]" />
              <span className="text-sm font-medium text-[#24b0d6]">{t('factory.tag')}</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#222222] mb-6">
              {t('factory.title')}
            </h1>
            <p className="text-lg md:text-xl text-[#666666]">
              {t('factory.description')}
            </p>
          </div>
        </div>
      </section>

      {/* Factory Showcase */}
      <section className="factory-showcase py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="factory-image space-y-6">
              <div className="relative rounded-2xl overflow-hidden shadow-xl group">
                <img
                  src="/factory-exterior.jpg"
                  alt="Factory Exterior"
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="font-bold text-2xl mb-2">{t('factory.section1.title')}</h3>
                  <p className="text-white/80">{t('factory.section1.desc')}</p>
                </div>
              </div>
              <div className="relative rounded-2xl overflow-hidden shadow-xl group">
                <img
                  src="/factory-lab.jpg"
                  alt="Quality Lab"
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="font-bold text-2xl mb-2">{t('factory.section2.title')}</h3>
                  <p className="text-white/80">{t('factory.section2.desc')}</p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-[#f8fafc] rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-[#222222] mb-6">{t('factory.capacity.title')}</h2>
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                    <div className="text-4xl font-bold text-[#24b0d6] mb-2">50,000+</div>
                    <div className="text-sm text-[#666666]">㎡ {t('factory.capacity.area')}</div>
                  </div>
                  <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                    <div className="text-4xl font-bold text-[#a3c644] mb-2">200+</div>
                    <div className="text-sm text-[#666666]">{t('factory.capacity.lines')}</div>
                  </div>
                  <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                    <div className="text-4xl font-bold text-[#24b0d6] mb-2">1000+</div>
                    <div className="text-sm text-[#666666]">{t('factory.capacity.employees')}</div>
                  </div>
                  <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                    <div className="text-4xl font-bold text-[#a3c644] mb-2">50M+</div>
                    <div className="text-sm text-[#666666]">{t('factory.capacity.units')}</div>
                  </div>
                </div>
              </div>

              <div className="bg-[#f8fafc] rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-[#222222] mb-6">{t('factory.cert.title')}</h2>
                <div className="space-y-4">
                  {certifications.map((cert, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <Award className="w-5 h-5 text-[#24b0d6]" />
                      <span className="text-[#666666]">{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-white to-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#222222] mb-4">{t('factory.facilities.title')}</h2>
            <p className="text-lg text-[#666666] max-w-2xl mx-auto">
              {t('factory.description')}
            </p>
          </div>

          <div className="facilities-grid grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilities.map((facility, index) => {
              const Icon = facility.icon;
              return (
                <div
                  key={index}
                  className="facility-card bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                >
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${facility.color}15` }}
                  >
                    <Icon className="w-7 h-7" style={{ color: facility.color }} />
                  </div>
                  <h3 className="text-lg font-bold text-[#222222] mb-2">
                    {language === 'zh' ? facility.titleZh : facility.title}
                  </h3>
                  <p className="text-sm text-[#666666]">
                    {language === 'zh' ? facility.descZh : facility.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="relative h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/factory-bg.jpg"
            alt="Factory Production"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70" />
        </div>

        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white max-w-2xl px-4">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('factory.tour.title')}</h2>
            <p className="text-lg text-white/80 mb-8">{t('factory.tour.desc')}</p>
            <button className="group inline-flex items-center gap-4 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-8 py-4 rounded-full transition-all duration-300 border border-white/30">
              <div className="w-14 h-14 bg-[#24b0d6] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play className="w-6 h-6 ml-1" fill="white" />
              </div>
              <span className="text-lg font-semibold">{t('factory.tour.cta')}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Quality Control */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#222222] mb-6">{t('factory.qc.title')}</h2>
              <p className="text-[#666666] mb-8 leading-relaxed">
                {t('factory.qc.desc')}
              </p>
              <div className="space-y-4">
                {qcItems.map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#24b0d6]" />
                    <span className="text-[#666666]">{language === 'zh' ? item.zh : item.en}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src="/process-lamination.jpg"
                alt="Quality Control"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
