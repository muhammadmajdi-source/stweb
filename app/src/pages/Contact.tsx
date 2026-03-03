import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, MessageSquare, Linkedin } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const contactInfo = [
  {
    icon: MapPin,
    label: 'contact.info.address',
    valueZh: '江苏省太仓市璜泾镇宝湾太仓璜泾产业园7号楼',
    valueEn: 'Building 7, Baowan Taicang Huangjing Industrial Park, Huangjing Town, Taicang City, Jiangsu Province, China',
    color: '#24b0d6',
  },
  {
    icon: Phone,
    label: 'contact.info.phone',
    valueZh: '+86 512 53982818',
    valueEn: '+86 512 53982818',
    color: '#a3c644',
  },
  {
    icon: Mail,
    label: 'contact.info.email',
    valueZh: 'info@firtung.com',
    valueEn: 'info@firtung.com',
    color: '#24b0d6',
  },
  {
    icon: Clock,
    label: 'contact.info.hours',
    valueZh: '周一至周五 8:00 - 17:00',
    valueEn: 'Mon-Fri 8:00 - 17:00',
    color: '#a3c644',
  },
];

const faqItems = [
  {
    qZh: '你们服务哪些行业？',
    qEn: 'What industries do you serve?',
    aZh: '我们主要服务于汽车行业，包括主机厂、一级和二级供应商，与传统和电动汽车制造商合作。',
    aEn: 'We primarily serve the automotive industry, including OEMs, Tier 1 and Tier 2 suppliers, working with both traditional and electric vehicle manufacturers.',
  },
  {
    qZh: '你们有哪些认证？',
    qEn: 'What certifications do you have?',
    aZh: '我们通过了ISO 9001和IATF 16949认证，确保我们的产品符合汽车行业最高的国际质量标准。',
    aEn: 'We are ISO 9001 and IATF 16949 certified, ensuring our products meet the highest international quality standards for the automotive industry.',
  },
  {
    qZh: '你们提供定制解决方案吗？',
    qEn: 'Do you offer custom solutions?',
    aZh: '是的，我们专注于开发根据客户特定要求量身定制的内饰解决方案，从材料选择到最终生产。',
    aEn: 'Yes, we specialize in developing custom interior solutions tailored to our clients\' specific requirements, from material selection to final production.',
  },
  {
    qZh: '你们的生产能力如何？',
    qEn: 'What is your production capacity?',
    aZh: '我们50,000+平方米的生产设施拥有200+条生产线，年产量超过5000万件，确保能够满足大规模需求。',
    aEn: 'Our 50,000+ square meter facility with 200+ production lines can produce over 50 million units annually, ensuring we can meet large-scale demands.',
  },
];

export default function Contact() {
  const { t, language } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.contact-hero',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out' }
      );

      gsap.fromTo('.contact-form-section',
        { x: -50, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 0.7, ease: 'expo.out',
          scrollTrigger: { trigger: '.contact-content', start: 'top 80%' }
        }
      );

      gsap.fromTo('.contact-info-section',
        { x: 50, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 0.7, ease: 'expo.out',
          scrollTrigger: { trigger: '.contact-content', start: 'top 80%' }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '', company: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div ref={sectionRef} className="pt-24">
      {/* Hero */}
      <section className="contact-hero relative py-20 md:py-32 bg-gradient-to-br from-[#f8fafc] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#24b0d6]/10 rounded-full mb-6">
              <Mail className="w-4 h-4 text-[#24b0d6]" />
              <span className="text-sm font-medium text-[#24b0d6]">{t('contact.tag')}</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#222222] mb-6">
              {t('contact.title')}
            </h1>
            <p className="text-lg md:text-xl text-[#666666]">
              {t('contact.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="contact-content py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div className="contact-form-section">
              <div className="bg-[#f8fafc] rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-[#222222] mb-6">{t('contact.form.title')}</h2>
                
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-[#a3c644]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-[#a3c644]" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#222222] mb-2">
                      {t('contact.form.success')}
                    </h3>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="relative">
                        <label
                          className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                            focusedField === 'name' || formData.name
                              ? '-top-2 text-xs text-[#24b0d6] bg-[#f8fafc] px-1'
                              : 'top-3 text-[#666666]'
                          }`}
                        >
                          {t('contact.form.name')} *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('name')}
                          onBlur={() => setFocusedField(null)}
                          required
                          className="w-full px-4 py-3 bg-white border border-[#e5e5e5] rounded-lg focus:border-[#24b0d6] focus:ring-2 focus:ring-[#24b0d6]/20 outline-none transition-all"
                        />
                      </div>
                      <div className="relative">
                        <label
                          className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                            focusedField === 'email' || formData.email
                              ? '-top-2 text-xs text-[#24b0d6] bg-[#f8fafc] px-1'
                              : 'top-3 text-[#666666]'
                          }`}
                        >
                          {t('contact.form.email')} *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('email')}
                          onBlur={() => setFocusedField(null)}
                          required
                          className="w-full px-4 py-3 bg-white border border-[#e5e5e5] rounded-lg focus:border-[#24b0d6] focus:ring-2 focus:ring-[#24b0d6]/20 outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="relative">
                        <label
                          className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                            focusedField === 'phone' || formData.phone
                              ? '-top-2 text-xs text-[#24b0d6] bg-[#f8fafc] px-1'
                              : 'top-3 text-[#666666]'
                          }`}
                        >
                          {t('contact.form.phone')}
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('phone')}
                          onBlur={() => setFocusedField(null)}
                          className="w-full px-4 py-3 bg-white border border-[#e5e5e5] rounded-lg focus:border-[#24b0d6] focus:ring-2 focus:ring-[#24b0d6]/20 outline-none transition-all"
                        />
                      </div>
                      <div className="relative">
                        <label
                          className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                            focusedField === 'company' || formData.company
                              ? '-top-2 text-xs text-[#24b0d6] bg-[#f8fafc] px-1'
                              : 'top-3 text-[#666666]'
                          }`}
                        >
                          {t('contact.form.company')}
                        </label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('company')}
                          onBlur={() => setFocusedField(null)}
                          className="w-full px-4 py-3 bg-white border border-[#e5e5e5] rounded-lg focus:border-[#24b0d6] focus:ring-2 focus:ring-[#24b0d6]/20 outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div className="relative">
                      <label
                        className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                          focusedField === 'message' || formData.message
                            ? '-top-2 text-xs text-[#24b0d6] bg-[#f8fafc] px-1'
                            : 'top-3 text-[#666666]'
                        }`}
                      >
                        {t('contact.form.message')}
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('message')}
                        onBlur={() => setFocusedField(null)}
                        rows={4}
                        className="w-full px-4 py-3 bg-white border border-[#e5e5e5] rounded-lg focus:border-[#24b0d6] focus:ring-2 focus:ring-[#24b0d6]/20 outline-none transition-all resize-none"
                      />
                    </div>

                    <button type="submit" className="w-full btn-primary group">
                      {t('contact.form.submit')}
                      <Send className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Contact Info */}
            <div className="contact-info-section space-y-6">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-6 bg-[#f8fafc] rounded-xl hover:shadow-lg transition-all duration-300"
                  >
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${item.color}10` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: item.color }} />
                    </div>
                    <div>
                      <div className="text-sm text-[#666666] mb-1">{t(item.label)}</div>
                      <div className="text-lg font-semibold text-[#222222]">
                        {language === 'zh' ? item.valueZh : item.valueEn}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Social Links */}
              <div className="p-6 bg-[#f8fafc] rounded-xl">
                <h3 className="font-bold text-[#222222] mb-4">{t('contact.connect.title')}</h3>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="w-12 h-12 bg-[#24b0d6] rounded-xl flex items-center justify-center text-white hover:bg-[#1a9bc4] transition-colors"
                  >
                    <MessageSquare className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 bg-[#0077b5] rounded-xl flex items-center justify-center text-white hover:bg-[#005885] transition-colors"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Map */}
              <div className="relative h-64 rounded-xl overflow-hidden bg-gradient-to-br from-[#24b0d6]/10 to-[#a3c644]/10 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-[#24b0d6] mx-auto mb-2" />
                  <p className="text-[#666666]">{t('contact.info.address')}</p>
                  <p className="text-sm text-[#999]">{language === 'zh' ? '太仓，江苏，中国' : 'Taicang, Jiangsu, China'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-32 bg-[#f8fafc]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#222222] mb-4">{t('contact.faq.title')}</h2>
            <p className="text-[#666666]">
              {language === 'zh' 
                ? '查找有关我们产品和服务的常见问题答案' 
                : 'Find answers to common questions about our products and services'}
            </p>
          </div>

          <div className="space-y-4">
            {faqItems.map((item, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="font-bold text-[#222222] mb-2">
                  {language === 'zh' ? item.qZh : item.qEn}
                </h3>
                <p className="text-[#666666]">
                  {language === 'zh' ? item.aZh : item.aEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
