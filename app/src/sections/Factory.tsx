import { useEffect, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Factory, FlaskConical, CheckCircle } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function FactoryTour() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.factory-header',
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.6, ease: 'expo.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
        }
      );

      gsap.fromTo('.factory-image',
        { x: -50, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 0.7, ease: 'expo.out',
          scrollTrigger: { trigger: '.factory-content', start: 'top 75%' }
        }
      );

      gsap.fromTo('.factory-info',
        { x: 50, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 0.7, ease: 'expo.out',
          scrollTrigger: { trigger: '.factory-content', start: 'top 75%' }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="factory"
      ref={sectionRef}
      className="py-20 md:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="factory-header text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#24b0d6]/10 rounded-full mb-6">
            <Factory className="w-4 h-4 text-[#24b0d6]" />
            <span className="text-sm font-medium text-[#24b0d6]">{t('factory.tag') as string}</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#222222] mb-4">
            {t('factory.title') as string}
          </h2>
          <p className="text-lg text-[#666666] max-w-2xl mx-auto">
            {t('factory.description') as string}
          </p>
        </div>

        {/* Factory Content */}
        <div className="factory-content grid lg:grid-cols-2 gap-12 items-center">
          {/* Images */}
          <div className="factory-image space-y-6">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src="/factory-exterior.jpg"
                alt="Factory Exterior"
                className="w-full h-64 md:h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="font-bold text-xl">{t('factory.section1.title') as string}</h3>
                <p className="text-sm opacity-80">{t('factory.section1.desc') as string}</p>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src="/factory-lab.jpg"
                alt="Quality Lab"
                className="w-full h-64 md:h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="font-bold text-xl">{t('factory.section2.title') as string}</h3>
                <p className="text-sm opacity-80">{t('factory.section2.desc') as string}</p>
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="factory-info space-y-8">
            <div className="bg-[#f8fafc] rounded-2xl p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-[#24b0d6]/10 rounded-xl flex items-center justify-center">
                  <Factory className="w-7 h-7 text-[#24b0d6]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#222222]">Production Capacity</h3>
                  <p className="text-[#666666]">State-of-the-art facilities</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-xl p-4 text-center">
                  <div className="text-3xl font-bold text-[#24b0d6]">50,000+</div>
                  <div className="text-sm text-[#666666]">㎡ Factory Area</div>
                </div>
                <div className="bg-white rounded-xl p-4 text-center">
                  <div className="text-3xl font-bold text-[#a3c644]">200+</div>
                  <div className="text-sm text-[#666666]">Production Lines</div>
                </div>
              </div>
            </div>

            <div className="bg-[#f8fafc] rounded-2xl p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-[#a3c644]/10 rounded-xl flex items-center justify-center">
                  <FlaskConical className="w-7 h-7 text-[#a3c644]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#222222]">Quality Assurance</h3>
                  <p className="text-[#666666]">International standards</p>
                </div>
              </div>
              <div className="space-y-3">
                {['ISO 9001 Certified', 'IATF 16949 Certified', 'Complete Traceability', '100% Inspection'].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#24b0d6]" />
                    <span className="text-[#666666]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
