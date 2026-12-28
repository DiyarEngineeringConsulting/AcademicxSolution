/* Design direction: Academicx "light beam" identity — navy field, white wordmark, one blue beam taken from the logo. */
import { useEffect, useState, type CSSProperties } from "react";
import { ArrowLeft, Check, ChevronDown } from "lucide-react";
import { Link } from "wouter";
import RequestModal from "@/components/RequestModal";
import { brandLogo, faqs, features, heroImage, portfolioItems, services, stats, steps } from "@/data/academix";
import { Beam, Container, SectionHeading, Stat, StudioButton } from "@/components/StudioPrimitives";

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
        <a className="studio-brand" href="#top" onClick={closeMenu} aria-label="Academicx Solution"><img src={brandLogo} alt="Academicx Solution" /></a>
        <nav className={`studio-nav ${menuOpen ? "is-open" : ""}`} aria-label="التنقل الرئيسي">
          <a href="#services" onClick={closeMenu}>الخدمات</a>
          <a href="#about" onClick={closeMenu}>عنّا</a>
          <a href="#portfolio" onClick={closeMenu}>أعمالنا</a>
          <a href="#how-it-works" onClick={closeMenu}>كيف نعمل</a>
          <a href="#faq" onClick={closeMenu}>الأسئلة</a>
          <StudioButton className="nav-action" type="button" onClick={() => { closeMenu(); openRequest(); }}>اطلب الخدمة <ArrowLeft size={16} /></StudioButton>
        </nav>
        <button className="nav-toggle" type="button" aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"} aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}><span /><span /></button>
      </header>

      <main id="top">
        <section className="studio-hero" style={{ "--hero-image": `url(${heroImage})` } as CSSProperties}>
          <Container className="hero-layout">
            <h1>حلول أكاديمية وتقنية<br />متكاملة لنجاحك.</h1>
            <p>نحن نقدم حلولاً شاملة تغطي جميع احتياجاتك الأكاديمية والتقنية، من حل الواجبات والمشاريع إلى تصميم المواقع والاستضافة. فريق متخصص وخبرة عميقة لضمان نجاحك.</p>
            <div className="hero-actions"><StudioButton type="button" onClick={() => openRequest()}>ابدأ من احتياجك <ArrowLeft size={18} /></StudioButton><StudioButton variant="secondary" href="#services">اكتشف الحلول</StudioButton></div>
            <Beam />
            <div className="hero-stats" aria-label="إحصاءات Academicx">{stats.slice(0, 3).map(([value, label]) => <div key={value}><strong dir="ltr">{value}</strong><span>{label}</span></div>)}</div>
          </Container>
        </section>

        <ul className="scope-strip" aria-label="مجالات العمل" dir="ltr">{["Academic solutions", "Web design", "Research support", "Graphic design", "Hosting"].map(item => <li key={item}>{item}</li>)}</ul>

        <section id="services" className="studio-section"><Container><SectionHeading title="مسارات مصممة حول احتياجك." description="اختر نقطة البداية الأقرب إليك. افتح البطاقة لتعرف كيف يمكن أن تتحول الفكرة إلى خطوة عملية." /><div className="service-list">{services.map(service => <article className="service-row" key={service.number}><span className="service-number" dir="ltr">{service.number}</span><div className="service-body"><h3>{service.title}</h3><p>{service.body}</p><ul className="tag-row">{service.tags.map(tag => <li key={tag}>{tag}</li>)}</ul></div><StudioButton variant="secondary" className="service-action" type="button" onClick={() => openRequest(service.title)}>اطلب هذه الخدمة</StudioButton></article>)}</div></Container></section>

        <section id="about" className="studio-section tone-light"><Container><SectionHeading title="لماذا نحن؟" description="ACADEMICX SOLUTION هي منصة متخصصة في تقديم حلول أكاديمية وتقنية متكاملة. نجمع بين الخبرة العميقة والتكنولوجيا الحديثة لضمان نجاحك." /><ul className="feature-grid">{features.map(feature => <li key={feature}><Check size={20} aria-hidden="true" /><span>{feature}</span></li>)}</ul></Container></section>

        <section className="stat-band" aria-label="إحصاءات Academicx"><Container className="stat-grid">{stats.map(([value, label]) => <Stat key={value} value={value} label={label} />)}</Container></section>

        <section id="portfolio" className="studio-section"><Container><SectionHeading title="أعمالنا المتميزة." description="نماذج من المشاريع الناجحة التي أنجزناها لعملائنا" /><div className="portfolio-grid">{portfolioItems.map((item, index) => <figure className="portfolio-card" key={`${item.title}-${index}`}><div className="portfolio-media"><img src={item.image} alt={item.title} loading="lazy" /></div><figcaption><h3>{item.title}</h3><span>{item.category}</span></figcaption></figure>)}</div></Container></section>

        <section id="how-it-works" className="studio-section tone-light"><Container><SectionHeading title="كيف نعمل؟" description="عملية بسيطة وسهلة للحصول على خدماتنا المتميزة" /><ol className="process-list">{steps.map(([number, title, body]) => <li key={number}><span className="process-number" dir="ltr">{number}</span><h3>{title}</h3><p>{body}</p></li>)}</ol></Container></section>

        <section id="faq" className="studio-section"><Container className="faq-layout"><SectionHeading title="أسئلة شائعة." description="إجابات مباشرة على أكثر الأسئلة شيوعًا حول خدمات ACADEMICX SOLUTION." /><div className="faq-list">{faqs.map(([question, answer], index) => <details key={question} open={index === 0}><summary><span>{question}</span><ChevronDown size={20} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div></Container></section>

        <section id="contact" className="studio-section contact-cta"><Container><div className="cta-head"><SectionHeading title="تواصل معنا." description="نحن هنا للإجابة على جميع استفساراتك والمساعدة في احتياجاتك." /><StudioButton type="button" onClick={() => openRequest()}>اطلب الخدمة الآن <ArrowLeft size={18} /></StudioButton></div><Beam /><div className="contact-list"><a href="tel:+967730087023"><small>Phone</small><span dir="ltr">+967 730 087 023</span></a><a href="mailto:academicx.solution@gmail.com"><small>Email</small><span dir="ltr">academicx.solution@gmail.com</span></a><a href="https://t.me/AcademicxSolution" target="_blank" rel="noreferrer"><small>Telegram</small><span dir="ltr">AcademicxSolution</span></a><a href="https://wa.me/967730087023" target="_blank" rel="noreferrer"><small>WhatsApp</small><span>تواصل معنا مباشرة</span></a></div></Container></section>
      </main>

      <footer className="studio-footer"><Container className="footer-top"><div className="footer-identity"><img src={brandLogo} alt="Academicx Solution" /><p>حلول أكاديمية وتقنية متكاملة لنجاحك.</p><a href="mailto:academicx.solution@gmail.com" dir="ltr">academicx.solution@gmail.com</a></div><div className="footer-links"><strong>الموقع</strong><a href="#services">الخدمات</a><a href="#portfolio">أعمالنا</a><a href="#how-it-works">كيف نعمل</a></div><div className="footer-links"><strong>المعلومات</strong><Link href="/privacy">سياسة الخصوصية</Link><Link href="/terms">شروط الاستخدام</Link><a href="#top">العودة للأعلى</a></div></Container><Container className="footer-bottom"><span>© 2026 Academicx Solution. جميع الحقوق محفوظة.</span></Container></footer>
      <RequestModal isOpen={requestOpen} onClose={() => setRequestOpen(false)} serviceName={selectedService} />
    </div>
  );
}
