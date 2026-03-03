import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Calendar, ArrowRight, Newspaper, Tag } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const newsItems = [
  {
    id: 1,
    titleZh: '杉桐参加2024上海国际汽车内饰展',
    titleEn: 'Suntong Participates in 2024 Shanghai International Auto Interiors Show',
    descZh: '展示最新内饰材料创新成果，与行业伙伴深入交流',
    descEn: 'Showcasing latest interior material innovations and in-depth exchanges with industry partners',
    dateZh: '2024年3月15日',
    dateEn: 'March 15, 2024',
    image: '/news-exhibition.jpg',
    category: 'exhibition',
    featured: true,
  },
  {
    id: 2,
    titleZh: '荣获ISO 9001质量管理体系认证',
    titleEn: 'Awarded ISO 9001 Quality Management System Certification',
    descZh: '标志着公司质量管理水平达到国际标准',
    descEn: 'Marking the company\'s quality management level reaching international standards',
    dateZh: '2024年2月28日',
    dateEn: 'February 28, 2024',
    image: '/factory-lab.jpg',
    category: 'certification',
    featured: false,
  },
  {
    id: 3,
    titleZh: '新生产线正式投产',
    titleEn: 'New Production Line Officially Launched',
    descZh: '年产能提升50%，更好地满足客户需求',
    descEn: 'Annual production capacity increased by 50% to better meet customer demands',
    dateZh: '2024年1月10日',
    dateEn: 'January 10, 2024',
    image: '/factory-bg.jpg',
    category: 'company',
    featured: false,
  },
];

const categories = [
  { key: 'all', labelZh: '全部', labelEn: 'All' },
  { key: 'company', labelZh: '公司', labelEn: 'Company' },
  { key: 'exhibition', labelZh: '展会', labelEn: 'Exhibition' },
  { key: 'certification', labelZh: '认证', labelEn: 'Certification' },
  { key: 'product', labelZh: '产品', labelEn: 'Product' },
];

export default function News() {
  const { t, language } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.news-hero',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out' }
      );

      gsap.fromTo('.news-card',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.5, stagger: 0.15, ease: 'expo.out',
          scrollTrigger: { trigger: '.news-grid', start: 'top 80%' }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const filteredNews = activeCategory === 'all' 
    ? newsItems 
    : newsItems.filter(item => item.category === activeCategory);

  const featuredNews = newsItems.find(item => item.featured);
  const regularNews = filteredNews.filter(item => !item.featured);

  return (
    <div ref={sectionRef} className="pt-24">
      {/* Hero */}
      <section className="news-hero relative py-20 md:py-32 bg-gradient-to-br from-[#f8fafc] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#24b0d6]/10 rounded-full mb-6">
              <Newspaper className="w-4 h-4 text-[#24b0d6]" />
              <span className="text-sm font-medium text-[#24b0d6]">{t('news.tag')}</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#222222] mb-6">
              {t('news.title')}
            </h1>
            <p className="text-lg md:text-xl text-[#666666]">
              {language === 'zh' 
                ? '了解杉桐的最新新闻和发展动态' 
                : 'Stay updated with the latest news and developments from Suntong'}
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b border-[#e5e5e5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category.key}
                onClick={() => setActiveCategory(category.key)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === category.key
                    ? 'bg-[#24b0d6] text-white'
                    : 'bg-[#f0f0f0] text-[#666666] hover:bg-[#24b0d6]/10 hover:text-[#24b0d6]'
                }`}
              >
                {language === 'zh' ? category.labelZh : category.labelEn}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured News */}
      {featuredNews && activeCategory === 'all' && (
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="news-card relative bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="grid lg:grid-cols-2">
                <div className="relative h-64 lg:h-auto">
                  <img
                    src={featuredNews.image}
                    alt={language === 'zh' ? featuredNews.titleZh : featuredNews.titleEn}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-[#24b0d6] text-white text-sm font-medium rounded-full">
                      {language === 'zh' ? '精选' : 'Featured'}
                    </span>
                  </div>
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-2 text-sm text-[#666666] mb-4">
                    <Calendar className="w-4 h-4" />
                    <span>{language === 'zh' ? featuredNews.dateZh : featuredNews.dateEn}</span>
                  </div>
                  <h2 className="text-2xl lg:text-3xl font-bold text-[#222222] mb-4">
                    {language === 'zh' ? featuredNews.titleZh : featuredNews.titleEn}
                  </h2>
                  <p className="text-[#666666] mb-6 leading-relaxed">
                    {language === 'zh' ? featuredNews.descZh : featuredNews.descEn}
                  </p>
                  <button className="inline-flex items-center gap-2 text-[#24b0d6] font-medium hover:gap-3 transition-all">
                    {t('news.readmore')}
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* News Grid */}
      <section className="py-20 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="news-grid grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularNews.map((item) => (
              <article
                key={item.id}
                className="news-card group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={language === 'zh' ? item.titleZh : item.titleEn}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 text-[#222222] text-xs font-medium rounded-full flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      {language === 'zh' 
                        ? categories.find(c => c.key === item.category)?.labelZh 
                        : categories.find(c => c.key === item.category)?.labelEn}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm text-[#666666] mb-3">
                    <Calendar className="w-4 h-4" />
                    <span>{language === 'zh' ? item.dateZh : item.dateEn}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#222222] mb-2 line-clamp-2 group-hover:text-[#24b0d6] transition-colors">
                    {language === 'zh' ? item.titleZh : item.titleEn}
                  </h3>
                  <p className="text-sm text-[#666666] line-clamp-2 mb-4">
                    {language === 'zh' ? item.descZh : item.descEn}
                  </p>
                  <button className="inline-flex items-center gap-2 text-sm font-medium text-[#24b0d6] group-hover:gap-3 transition-all">
                    {t('news.readmore')}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-gradient-to-r from-[#24b0d6] to-[#1a9bc4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">{t('news.subscribe.title')}</h2>
          <p className="text-lg text-white/80 mb-8">{t('news.subscribe.desc')}</p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input
              type="email"
              placeholder={language === 'zh' ? '输入您的邮箱' : 'Enter your email'}
              className="flex-1 px-6 py-4 rounded-lg text-[#222222] outline-none focus:ring-2 focus:ring-white/50"
            />
            <button className="px-8 py-4 bg-[#222222] text-white font-semibold rounded-lg hover:bg-[#333] transition-colors">
              {t('news.subscribe.btn')}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
