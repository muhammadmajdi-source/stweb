import React, { createContext, useContext, useState, useCallback } from 'react';

export type Language = 'zh' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  zh: {
    // Navigation
    'nav.home': '首页',
    'nav.about': '关于我们',
    'nav.business': '业务板块',
    'nav.factory': '工厂一览',
    'nav.news': '公司新闻',
    'nav.contact': '联系我们',
    
    // Hero
    'hero.title1': '精工细作',
    'hero.title2': '汽车内饰',
    'hero.title3': '解决方案',
    'hero.subtitle': '以创新材料和卓越工艺提升驾驶体验',
    'hero.cta.primary': '探索我们的解决方案',
    'hero.cta.secondary': '观看视频',
    
    // About
    'about.tag': '关于我们',
    'about.title': '以精准与热情打造内饰卓越品质',
    'about.description': '多年来，Fir Tung一直是汽车内饰解决方案领域的卓越标杆。我们将尖端技术与永恒工艺相结合，交付超越期望的组件。',
    'about.stat1': '年经验',
    'about.stat2': '全球客户',
    'about.stat3': '认证',
    'about.cta': '了解更多关于我们的故事',
    'about.story.title': '我们的故事',
    'about.story.p1': 'Fir Tung汽车内饰材料有限公司成立于2017年，从一家小型本地制造商发展成为领先的汽车内饰解决方案供应商。我们的旅程以对卓越和创新的不懈追求为标志。',
    'about.story.p2': '今天，我们为全球50多家客户提供服务，包括主要主机厂和一级供应商。我们最先进的设施和敬业的专家团队确保每件产品都符合最高的质量和精度标准。',
    'about.values.title': '我们的核心价值观',
    'about.values.precision': '精准',
    'about.values.precision.desc': '每个组件都经过精心打造，注重细节',
    'about.values.innovation': '创新',
    'about.values.innovation.desc': '在汽车内饰解决方案领域不断突破边界',
    'about.values.quality': '品质',
    'about.values.quality.desc': '以ISO认证为后盾的卓越标准',
    'about.journey.title': '我们的发展历程',
    
    // Business
    'business.tag': '我们的业务',
    'business.title': '全方位内饰解决方案',
    'business.subtitle': '从概念到交付，我们以精准处理每一个环节',
    'business.process.title': '我们的工艺流程',
    'business.process.step1': '材料选择',
    'business.process.step1.desc': '全球采购优质原材料',
    'business.process.step2': '精密加工',
    'business.process.step2.desc': '采用先进设备进行精密制造',
    'business.process.step3': '质量控制',
    'business.process.step3.desc': '每个阶段进行严格测试',
    'business.process.step4': '交付服务',
    'business.process.step4.desc': '准时交付，全程可追溯',
    
    // Material Module
    'material.title': '材料板块',
    'material.description': '优质3D织物、表皮材料和无纺布，为耐用与美观而设计。',
    'material.item1': '3D织物',
    'material.item2': '表皮',
    'material.item3': '无纺布',
    'material.showcase.title': '材料展示',
    'material.showcase.desc': '我们的优质材料专为耐用性、舒适性和美学卓越而设计',
    
    // Processing Module
    'processing.title': '加工板块',
    'processing.description': '精密加工工艺，将原材料转化为精密组件。',
    'processing.item1': '复合',
    'processing.item2': '裁切',
    'processing.item3': '打孔',
    'processing.item4': '绗缝',
    'processing.item5': '刺绣',
    'processing.item6': '烫印',
    'processing.item7': '丝印',
    'processing.item8': '激光切割',
    'processing.item9': '缝纫',
    
    // Covering Module
    'covering.title': '包覆板块',
    'covering.description': '专业包覆服务，以完美贴合完成每一个组件。',
    'covering.item1': '普通注塑',
    'covering.item2': '双色注塑',
    'covering.item3': '硅胶注塑',
    'covering.item4': '包覆',
    
    // Lighting Module
    'lighting.title': '氛围灯板块',
    'lighting.description': '创新照明解决方案，营造氛围与功能之美。',
    'lighting.item1': '柔性发光产品',
    'lighting.item2': '发光遮阳帘',
    'lighting.item3': '星空顶',
    'lighting.item4': '控制器',
    
    // Craftsmanship
    'craft.title': '工艺的艺术',
    'craft.subtitle': '观看我们将原材料转化为卓越内饰解决方案的过程',
    'craft.cta': '观看完整视频',
    
    // Testimonials
    'testimonials.tag': '客户评价',
    'testimonials.title': '客户对我们的评价',
    'testimonial1.name': '张经理',
    'testimonial1.title': '采购总监，某知名主机厂',
    'testimonial1.content': '杉桐始终如一地交付符合我们严格品质标准的内饰组件。他们对卓越的承诺无与伦比。',
    'testimonial2.name': '李总',
    'testimonial2.title': '总经理，一级供应商',
    'testimonial2.content': '与Fir Tung合作彻底改变了我们的供应链。他们的精度和可靠性超越了所有期望。',
    'testimonial3.name': '王总监',
    'testimonial3.title': '研发总监，新能源汽车品牌',
    'testimonial3.content': 'Fir Tung带来的创新解决方案帮助我们创造了行业中最令人印象深刻的内饰。',
    'testimonial4.name': '陈经理',
    'testimonial4.title': '质量经理，合资车企',
    'testimonial4.content': '他们对质量的执着体现在每一个组件中。Fir Tung是我们成功不可或缺的一部分。',
    
    // Clients
    'clients.title': '受到行业领导者信赖',
    'clients.subtitle': '加入满意客户的行列',
    
    // Contact
    'contact.tag': '联系我们',
    'contact.title': '开启您的项目',
    'contact.subtitle': '联系我们，讨论如何为您的车辆带来卓越品质',
    'contact.form.name': '姓名',
    'contact.form.email': '邮箱',
    'contact.form.phone': '电话',
    'contact.form.company': '公司名称',
    'contact.form.message': '项目需求',
    'contact.form.submit': '发送咨询',
    'contact.form.success': '感谢您的咨询！我们会尽快与您联系。',
    'contact.info.address': '地址',
    'contact.info.phone': '电话',
    'contact.info.email': '邮箱',
    'contact.info.hours': '工作时间',
    'contact.info.hours.value': '周一至周五 8:00 - 17:00',
    'contact.faq.title': '常见问题',
    'contact.connect.title': '关注我们',
    'contact.form.title': '给我们留言',
    
    // Footer
    'footer.slogan': '精准打造的内饰解决方案',
    'footer.quicklinks': '快速链接',
    'footer.business': '业务板块',
    'footer.contact': '联系方式',
    'footer.copyright': '版权所有',
    'footer.privacy': '隐私政策',
    'footer.terms': '使用条款',
    
    // Factory
    'factory.tag': '工厂一览',
    'factory.title': '现代化生产设施',
    'factory.description': '我们的工厂配备最先进的生产设备，确保每一个产品都达到最高品质标准。',
    'factory.section1.title': '生产车间',
    'factory.section1.desc': '配备自动化生产线，实现高效精密制造',
    'factory.section2.title': '质量检测中心',
    'factory.section2.desc': '严格的质检流程，确保产品符合国际标准',
    'factory.capacity.title': '生产能力',
    'factory.capacity.area': '工厂面积',
    'factory.capacity.lines': '生产线',
    'factory.capacity.employees': '员工人数',
    'factory.capacity.units': '年产量',
    'factory.cert.title': '认证资质',
    'factory.facilities.title': '我们的设施',
    'factory.tour.title': '参观我们的工厂',
    'factory.tour.desc': '虚拟参观我们最先进的生产设施',
    'factory.tour.cta': '观看工厂视频',
    'factory.qc.title': '质量控制',
    'factory.qc.desc': '我们全面的质量管理体系确保每件产品都符合最高标准。从进料检验到最终产品测试，我们在每个阶段都保持严格控制。',
    
    // News
    'news.tag': '公司新闻',
    'news.title': '最新动态',
    'news.readmore': '阅读更多',
    'news.viewall': '查看全部新闻',
    'news.subscribe.title': '订阅我们的新闻通讯',
    'news.subscribe.desc': '获取最新新闻和动态，直接发送到您的邮箱',
    'news.subscribe.btn': '订阅',
    'news.category.all': '全部',
    'news.category.company': '公司',
    'news.category.exhibition': '展会',
    'news.category.certification': '认证',
    'news.category.product': '产品',
    'news.item1.title': 'Fir Tung参加2024上海国际汽车内饰展',
    'news.item1.desc': '展示最新内饰材料创新成果，与行业伙伴深入交流',
    'news.item1.date': '2024年3月15日',
    'news.item2.title': '荣获ISO 9001质量管理体系认证',
    'news.item2.desc': '标志着公司质量管理水平达到国际标准',
    'news.item2.date': '2024年2月28日',
    'news.item3.title': '新生产线正式投产',
    'news.item3.desc': '年产能提升50%，更好地满足客户需求',
    'news.item3.date': '2024年1月10日',
    
    // Common
    'common.learnmore': '了解更多',
    'common.viewdetails': '查看详情',
    'common.send': '发送',
    'common.submit': '提交',
    'common.cancel': '取消',
    'common.close': '关闭',
    'common.loading': '加载中',
    'common.success': '成功',
    'common.error': '错误',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.business': 'Business',
    'nav.factory': 'Factory',
    'nav.news': 'News',
    'nav.contact': 'Contact',
    
    // Hero
    'hero.title1': 'Precision-crafted',
    'hero.title2': 'Automotive Interior',
    'hero.title3': 'Solutions',
    'hero.subtitle': 'Elevating driving experiences with innovative materials and exceptional craftsmanship',
    'hero.cta.primary': 'Explore Our Solutions',
    'hero.cta.secondary': 'Watch Video',
    
    // About
    'about.tag': 'About Us',
    'about.title': 'Crafting Interior Excellence with Precision and Passion',
    'about.description': 'For years, Fir Tung has been a benchmark of excellence in automotive interior solutions. We combine cutting-edge technology with timeless craftsmanship to deliver components that exceed expectations.',
    'about.stat1': 'Years Experience',
    'about.stat2': 'Global Clients',
    'about.stat3': 'Certified',
    'about.cta': 'Learn More About Our Story',
    'about.story.title': 'Our Story',
    'about.story.p1': 'Founded in 2017, Suzhou Fir Tung Automotive Interior Materials Co., Ltd. has grown from a small local manufacturer to a leading supplier of automotive interior solutions. Our journey has been defined by a relentless pursuit of excellence and innovation.',
    'about.story.p2': 'Today, we serve over 50 clients worldwide, including major OEMs and Tier 1 suppliers. Our state-of-the-art facilities and dedicated team of professionals ensure that every product meets the highest standards of quality and precision.',
    'about.values.title': 'Our Core Values',
    'about.values.precision': 'Precision',
    'about.values.precision.desc': 'Every component crafted with meticulous attention to detail',
    'about.values.innovation': 'Innovation',
    'about.values.innovation.desc': 'Continuously pushing boundaries in automotive interior solutions',
    'about.values.quality': 'Quality',
    'about.values.quality.desc': 'Uncompromising standards backed by ISO certifications',
    'about.journey.title': 'Our Journey',
    
    // Business
    'business.tag': 'Our Business',
    'business.title': 'Comprehensive Interior Solutions',
    'business.subtitle': 'From concept to delivery, we handle every aspect with precision',
    'business.process.title': 'Our Process',
    'business.process.step1': 'Material Selection',
    'business.process.step1.desc': 'Premium raw materials sourced globally',
    'business.process.step2': 'Processing',
    'business.process.step2.desc': 'Precision manufacturing with advanced equipment',
    'business.process.step3': 'Quality Control',
    'business.process.step3.desc': 'Rigorous testing at every stage',
    'business.process.step4': 'Delivery',
    'business.process.step4.desc': 'On-time delivery with full traceability',
    
    // Material Module
    'material.title': 'Materials',
    'material.description': 'Premium 3D fabrics, surface materials, and non-woven fabrics designed for durability and aesthetics.',
    'material.item1': '3D Fabrics',
    'material.item2': 'Surface Materials',
    'material.item3': 'Non-woven Fabrics',
    'material.showcase.title': 'Material Showcase',
    'material.showcase.desc': 'Our premium materials are engineered for durability, comfort, and aesthetic excellence',
    
    // Processing Module
    'processing.title': 'Processing',
    'processing.description': 'Precision processing techniques transforming raw materials into refined components.',
    'processing.item1': 'Lamination',
    'processing.item2': 'Cutting',
    'processing.item3': 'Perforation',
    'processing.item4': 'Quilting',
    'processing.item5': 'Embroidery',
    'processing.item6': 'Hot Stamping',
    'processing.item7': 'Screen Printing',
    'processing.item8': 'Laser Cutting',
    'processing.item9': 'Sewing',
    
    // Covering Module
    'covering.title': 'Covering',
    'covering.description': 'Professional covering services delivering perfect fit for every component.',
    'covering.item1': 'Standard Injection',
    'covering.item2': 'Two-color Injection',
    'covering.item3': 'Silicone Injection',
    'covering.item4': 'Covering',
    
    // Lighting Module
    'lighting.title': 'Ambient Lighting',
    'lighting.description': 'Innovative lighting solutions creating atmosphere and functional brilliance.',
    'lighting.item1': 'Flexible Light Products',
    'lighting.item2': 'Lighted Sunshades',
    'lighting.item3': 'Starry Sky Roof',
    'lighting.item4': 'Controllers',
    
    // Craftsmanship
    'craft.title': 'The Art of Craftsmanship',
    'craft.subtitle': 'Watch how we transform raw materials into exceptional interior solutions',
    'craft.cta': 'Watch Full Video',
    
    // Testimonials
    'testimonials.tag': 'Testimonials',
    'testimonials.title': 'What Our Clients Say',
    'testimonial1.name': 'Manager Zhang',
    'testimonial1.title': 'Procurement Director, Major OEM',
    'testimonial1.content': 'Suntong consistently delivers interior components that meet our stringent quality standards. Their commitment to excellence is unmatched.',
    'testimonial2.name': 'CEO Li',
    'testimonial2.title': 'General Manager, Tier1 Supplier',
    'testimonial2.content': 'Partnering with Suntong has transformed our supply chain. Their precision and reliability exceed all expectations.',
    'testimonial3.name': 'Director Wang',
    'testimonial3.title': 'R&D Director, NEV Brand',
    'testimonial3.content': 'The innovative solutions Fir Tung brings have helped us create some of the most impressive interiors in the industry.',
    'testimonial4.name': 'Manager Chen',
    'testimonial4.title': 'Quality Manager, Joint Venture',
    'testimonial4.content': 'Their dedication to quality is evident in every component. Fir Tung is an integral part of our success.',
    
    // Clients
    'clients.title': 'Trusted by Industry Leaders',
    'clients.subtitle': 'Join the ranks of our satisfied customers',
    
    // Contact
    'contact.tag': 'Contact Us',
    'contact.title': 'Start Your Project',
    'contact.subtitle': 'Get in touch to discuss how we can bring excellence to your vehicles',
    'contact.form.name': 'Name',
    'contact.form.email': 'Email',
    'contact.form.phone': 'Phone',
    'contact.form.company': 'Company',
    'contact.form.message': 'Project Requirements',
    'contact.form.submit': 'Send Inquiry',
    'contact.form.success': 'Thank you for your inquiry! We will contact you soon.',
    'contact.info.address': 'Address',
    'contact.info.phone': 'Phone',
    'contact.info.email': 'Email',
    'contact.info.hours': 'Working Hours',
    'contact.info.hours.value': 'Mon-Fri 8:00 - 17:00',
    'contact.faq.title': 'Frequently Asked Questions',
    'contact.connect.title': 'Connect With Us',
    'contact.form.title': 'Send us a Message',
    
    // Footer
    'footer.slogan': 'Precision-crafted Interior Solutions',
    'footer.quicklinks': 'Quick Links',
    'footer.business': 'Business Areas',
    'footer.contact': 'Contact Info',
    'footer.copyright': 'All Rights Reserved',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Use',
    
    // Factory
    'factory.tag': 'Factory Tour',
    'factory.title': 'Modern Production Facilities',
    'factory.description': 'Our factory is equipped with state-of-the-art production equipment to ensure every product meets the highest quality standards.',
    'factory.section1.title': 'Production Workshop',
    'factory.section1.desc': 'Equipped with automated production lines for efficient and precise manufacturing',
    'factory.section2.title': 'Quality Control Center',
    'factory.section2.desc': 'Rigorous quality inspection processes ensuring products meet international standards',
    'factory.capacity.title': 'Production Capacity',
    'factory.capacity.area': 'Factory Area',
    'factory.capacity.lines': 'Production Lines',
    'factory.capacity.employees': 'Employees',
    'factory.capacity.units': 'Annual Output',
    'factory.cert.title': 'Certifications',
    'factory.facilities.title': 'Our Facilities',
    'factory.tour.title': 'See Our Factory in Action',
    'factory.tour.desc': 'Take a virtual tour of our state-of-the-art production facilities',
    'factory.tour.cta': 'Watch Factory Tour',
    'factory.qc.title': 'Quality Control',
    'factory.qc.desc': 'Our comprehensive quality management system ensures that every product meets the highest standards. From incoming material inspection to final product testing, we maintain strict control at every stage.',
    
    // News
    'news.tag': 'Company News',
    'news.title': 'Latest Updates',
    'news.readmore': 'Read More',
    'news.viewall': 'View All News',
    'news.subscribe.title': 'Subscribe to Our Newsletter',
    'news.subscribe.desc': 'Get the latest news and updates delivered directly to your inbox',
    'news.subscribe.btn': 'Subscribe',
    'news.category.all': 'All',
    'news.category.company': 'Company',
    'news.category.exhibition': 'Exhibition',
    'news.category.certification': 'Certification',
    'news.category.product': 'Product',
    'news.item1.title': 'Fir Tung Participates in 2024 Shanghai International Auto Interiors Show',
    'news.item1.desc': 'Showcasing latest interior material innovations and in-depth exchanges with industry partners',
    'news.item1.date': 'March 15, 2024',
    'news.item2.title': 'Awarded ISO 9001 Quality Management System Certification',
    'news.item2.desc': 'Marking the company\'s quality management level reaching international standards',
    'news.item2.date': 'February 28, 2024',
    'news.item3.title': 'New Production Line Officially Launched',
    'news.item3.desc': 'Annual production capacity increased by 50% to better meet customer demands',
    'news.item3.date': 'January 10, 2024',
    
    // Common
    'common.learnmore': 'Learn More',
    'common.viewdetails': 'View Details',
    'common.send': 'Send',
    'common.submit': 'Submit',
    'common.cancel': 'Cancel',
    'common.close': 'Close',
    'common.loading': 'Loading',
    'common.success': 'Success',
    'common.error': 'Error',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('zh');

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    document.documentElement.lang = lang;
  }, []);

  const t = useCallback((key: string): string => {
    const translation = translations[language][key as keyof typeof translations.zh];
    return (translation as string) || key;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
