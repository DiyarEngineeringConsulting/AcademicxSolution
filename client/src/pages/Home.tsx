/* Design direction: Academix Sapphire Studio — Arabic-first bilingual tech-studio layout preserving original content, colors, and logo. */
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowUpLeft, Check, ChevronDown } from "lucide-react";
import { Link } from "wouter";
import RequestModal from "@/components/RequestModal";
import { brandLogo, faqs, features, heroImage, portfolioItems, services, stats, steps } from "@/data/academix";
import { BilingualHeading, Card, Container, Stat, StudioButton, Ticker } from "@/components/StudioPrimitives";
import "@/studio-refinements.css";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [requestOpen, setRequestOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("الخدمة");
  const openRequest = (serviceName = "الخدمة") => { setSelectedService(serviceName); setRequestOpen(true); };
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    const handleKey = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKey);
    return () => { window.removeEventListener("scroll", handleScroll); window.removeEventListener("keydown", handleKey); };
  }, []);

  return (
    <div className="studio-site" dir="rtl">
      <header className={`studio-header ${scrolled ? "is-scrolled" : ""}`}>
        <a className="studio-brand" href="#top" onClick={closeMenu} aria-label="Academix Solution"><img src={brandLogo} alt="Academix Solution" /></a>
        <nav className={`studio-nav ${menuOpen ? "is-open" : ""}`} aria-label="التنقل الرئيسي">
          <a href="#services" onClick={closeMenu}><span>الخدمات</span><small dir="ltr">OFFERINGS</small></a>
          <a href="#about" onClick={closeMenu}><span>عنّا</span><small dir="ltr">ABOUT</small></a>
          <a href="#portfolio" onClick={closeMenu}><span>أعمالنا</span><small dir="ltr">SELECTED</small></a>
          <a href="#how-it-works" onClick={closeMenu}><span>كيف نعمل</span><small dir="ltr">PROCESS</small></a>
          <a href="#faq" onClick={closeMenu}><span>الأسئلة</span><small dir="ltr">FAQ</small></a>
          <StudioButton className="nav-action" type="button" onClick={() => { closeMenu(); openRequest(); }}>اطلب الخدمة <ArrowLeft size={16} /></StudioButton>
        </nav>
        <button className="nav-toggle" type="button" aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"} aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}><span /><span /></button>
      </header>

      <main id="top">
        <section className="studio-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(9,38,49,.22), rgba(9,38,49,.86)), url(${heroImage})` }}>
          <div className="hero-bloom" aria-hidden="true" />
          <Container className="hero-layout"><div className="hero-copy"><div className="hero-label" dir="ltr">ACADEMIX / EDUCATION SOLUTIONS</div><h1>حلول أكاديمية وتقنية<br /><em>متكاملة لنجاحك.</em></h1><p>نحن نقدم حلولاً شاملة تغطي جميع احتياجاتك الأكاديمية والتقنية، من حل الواجبات والمشاريع إلى تصميم المواقع والاستضافة. فريق متخصص وخبرة عميقة لضمان نجاحك.</p><div className="hero-actions"><StudioButton type="button" onClick={() => openRequest()}>ابدأ من احتياجك <ArrowLeft size={18} /></StudioButton><StudioButton variant="ghost" href="#services">اكتشف الحلول <ArrowUpLeft size={17} /></StudioButton></div></div><div className="hero-stats" aria-label="إحصاءات Academix">{stats.slice(0, 3).map(([value, label]) => <div key={value}><strong dir="ltr">{value}</strong><span>{label}</span></div>)}</div></Container>
          <a className="scroll-cue" href="#services" dir="ltr"><span>SCROLL TO EXPLORE</span><i /></a>
        </section>

        <Ticker items={["ACADEMIC SOLUTIONS", "WEB DESIGN", "RESEARCH SUPPORT", "GRAPHIC DESIGN", "HOSTING"]} />

        <section id="services" className="studio-section services-section"><Container><BilingualHeading index="01" eyebrow="CORE OFFERINGS" title={<>مسارات مصممة<em> حول احتياجك.</em></>} description="اختر نقطة البداية الأقرب إليك. افتح البطاقة لتعرف كيف يمكن أن تتحول الفكرة إلى خطوة عملية." /><div className="service-grid">{services.map(service => <Card className="service-card" key={service.number}><div className="card-meta" dir="ltr"><span>{service.number}</span><small>{service.label}</small></div><h3>{service.title}</h3><p>{service.body}</p><div className="tag-row">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div><StudioButton variant="ghost" className="service-action" type="button" onClick={() => openRequest(service.title)}>اطلب هذه الخدمة <ArrowLeft size={16} /></StudioButton></Card>)}</div></Container></section>

        <section id="about" className="studio-section about-section"><Container className="about-layout"><BilingualHeading tone="light" index="02" eyebrow="ABOUT ACADEMIX" title={<>لماذا <em>نحن؟</em></>} description="ACADEMIX SOLUTION هي منصة متخصصة في تقديم حلول أكاديمية وتقنية متكاملة. نجمع بين الخبرة العميقة والتكنولوجيا الحديثة لضمان نجاحك." /><div className="feature-grid">{features.map((feature, index) => <div className="feature-item" key={feature}><span dir="ltr">{String(index + 1).padStart(2, "0")}</span><p>{feature}</p><Check size={17} /></div>)}</div></Container></section>

        <section className="stat-band" aria-label="إحصاءات Academix"><Container className="stat-grid">{stats.map(([value, label, caption]) => <Stat key={value} value={value} label={label} caption={caption} />)}</Container></section>

        <section id="portfolio" className="studio-section portfolio-section"><Container><BilingualHeading index="03" eyebrow="SELECTED WORK" title={<>أعمالنا <em>المتميزة.</em></>} description="نماذج من المشاريع الناجحة التي أنجزناها لعملائنا" /><div className="portfolio-grid">{portfolioItems.map((item, index) => <article className={`portfolio-card portfolio-card-${index + 1}`} key={`${item.title}-${index}`}><img src={item.image} alt={item.title} loading="lazy" /><div className="portfolio-overlay"><span>{item.category}</span><h3>{item.title}</h3><ArrowUpLeft size={19} /></div></article>)}</div></Container></section>

        <section id="how-it-works" className="studio-section process-section"><Container className="process-layout"><BilingualHeading tone="light" index="04" eyebrow="HOW IT WORKS" title={<>كيف <em>نعمل؟</em></>} description="عملية بسيطة وسهلة للحصول على خدماتنا المتميزة" /><ol className="process-list">{steps.map(([number, title, body]) => <li key={number}><span className="process-number" dir="ltr">{number}</span><div><h3>{title}</h3><p>{body}</p></div></li>)}</ol></Container></section>

        <section id="faq" className="studio-section faq-section"><Container className="faq-layout"><BilingualHeading index="05" eyebrow="COMMON QUESTIONS" title={<>أسئلة <em>شائعة.</em></>} description="إجابات مباشرة على أكثر الأسئلة شيوعًا حول خدمات ACADEMIX SOLUTION." /><div className="faq-list">{faqs.map(([question, answer], index) => <details key={question} open={index === 0}><summary><span>{question}</span><ChevronDown size={19} /></summary><p>{answer}</p></details>)}</div></Container></section>

        <section id="contact" className="contact-cta"><div className="cta-bloom" aria-hidden="true" /><Container className="cta-layout"><div><BilingualHeading index="06" eyebrow="CONTACT ACADEMIX" title={<>تواصل <em>معنا.</em></>} description="نحن هنا للإجابة على جميع استفساراتك والمساعدة في احتياجاتك." /><StudioButton type="button" onClick={() => openRequest()}>اطلب الخدمة الآن <ArrowLeft size={18} /></StudioButton></div><div className="contact-list"><a href="tel:+967739750294"><small dir="ltr">PHONE</small><span dir="ltr">+967 739 750 294</span></a><a href="mailto:academicx.solution@gmail.com"><small dir="ltr">EMAIL</small><span dir="ltr">academicx.solution@gmail.com</span></a><a href="https://t.me/AcademicxSolution" target="_blank" rel="noreferrer"><small dir="ltr">TELEGRAM</small><span dir="ltr">AcademicxSolution</span></a><a href="https://wa.me/967739750294" target="_blank" rel="noreferrer"><small dir="ltr">WHATSAPP</small><span>تواصل معنا مباشرة</span></a></div></Container></section>
      </main>

      <footer className="studio-footer"><Container className="footer-top"><div className="footer-identity"><img src={brandLogo} alt="Academix Solution" /><p>حلول أكاديمية وتقنية متكاملة لنجاحك.</p><a href="mailto:academicx.solution@gmail.com" dir="ltr">academicx.solution@gmail.com</a></div><div className="footer-links"><strong>الموقع</strong><a href="#services">الخدمات <small dir="ltr">OFFERINGS</small></a><a href="#portfolio">أعمالنا <small dir="ltr">SELECTED</small></a><a href="#how-it-works">كيف نعمل <small dir="ltr">PROCESS</small></a></div><div className="footer-links"><strong>المعلومات</strong><Link href="/privacy">سياسة الخصوصية <small dir="ltr">PRIVACY</small></Link><Link href="/terms">شروط الاستخدام <small dir="ltr">TERMS</small></Link><a href="#top">العودة للأعلى <small dir="ltr">TOP</small></a></div></Container><Container className="footer-bottom"><span>© 2026 Academix Solution. جميع الحقوق محفوظة.</span><small dir="ltr">ACADEMIX / EDUCATION SOLUTIONS</small></Container></footer>
      <RequestModal isOpen={requestOpen} onClose={() => setRequestOpen(false)} serviceName={selectedService} />
    </div>
  );
}
