/* Design direction: Academix Sapphire Studio — bilingual dark tech-studio structure, original sapphire/ivory palette and approved logo preserved. */
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowUpLeft, Check, ChevronDown, Menu, X } from "lucide-react";
import { Link } from "wouter";
import RequestModal from "@/components/RequestModal";

const heroImage = "https://d2xsxph8kpxj0f.cloudfront.net/310519663649825384/D9RoQWq4hzNcuC2xHpmFx3/hero-background-jcCwN2TUxMJnbwzu293pDU.webp";
const brandLogo = "https://raw.githubusercontent.com/DiyarEngineeringConsulting/AcademicxSolution/main/brand-assets/academix-solution-wordmark-transparent.png";

const services = [
  { number: "01", label: "ACADEMIC", title: "حل الواجبات", body: "حل شامل وسريع لجميع الواجبات الدراسية بجودة عالية", tags: ["واجبات", "دراسة"] },
  { number: "02", label: "PROJECTS", title: "المشاريع", body: "تطوير مشاريع أكاديمية احترافية وفقاً لمتطلباتك", tags: ["تطوير", "تنفيذ"] },
  { number: "03", label: "RESEARCH", title: "الأبحاث", body: "كتابة أبحاث علمية متقنة مع توثيق كامل", tags: ["أبحاث", "توثيق"] },
  { number: "04", label: "EXAMS", title: "الاختبارات", body: "تحضير شامل وحل نماذج اختبارات سابقة", tags: ["تحضير", "نماذج"] },
  { number: "05", label: "CONSULTING", title: "الاستشارات", body: "استشارات متخصصة في مختلف المجالات الأكاديمية", tags: ["استشارة", "توجيه"] },
  { number: "06", label: "GRAPHIC DESIGN", title: "التصميم الجرافيكي", body: "تصاميم احترافية وجذابة لجميع احتياجاتك", tags: ["هوية", "تصميم"] },
  { number: "07", label: "WEB DESIGN", title: "تصميم المواقع", body: "مواقع ويب حديثة وسريعة وسهلة الاستخدام", tags: ["ويب", "تجربة"] },
  { number: "08", label: "HOSTING", title: "الاستضافة", body: "خدمات استضافة موثوقة وآمنة بأسعار منافسة", tags: ["أمان", "سرعة"] },
];

const features = [
  "فريق متخصص وذو خبرة عميقة",
  "جودة عالية وسرعة في التنفيذ",
  "دعم عملاء متميز 24/7",
  "أسعار منافسة وشفافة",
  "ضمان رضا العميل 100%",
  "سرية تامة للمعلومات",
];

const portfolioItems = [
  { title: "تصميم مواقع احترافية", category: "تطوير ويب", image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663649825384/D9RoQWq4hzNcuC2xHpmFx3/portfolio-website-design-fBHg5twLHpytJVjxdEAzw6.webp" },
  { title: "لوحة تحكم تعليمية", category: "تطبيق تعليمي", image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663649825384/D9RoQWq4hzNcuC2xHpmFx3/portfolio-dashboard-education-bzX5y7twGGfkVgc7Edh2wt.webp" },
  { title: "أبحاث أكاديمية", category: "محتوى أكاديمي", image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663649825384/D9RoQWq4hzNcuC2xHpmFx3/portfolio-research-academic-jWvF8fqSU9Y4HkKdudcnyT.webp" },
  { title: "عروض تقديمية احترافية", category: "محتوى بصري", image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663649825384/D9RoQWq4hzNcuC2xHpmFx3/portfolio-presentation-i77VxXT8gtrqyiwSUFCYFQ.webp" },
  { title: "تصميم جرافيكي إبداعي", category: "تصميم جرافيكي", image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663649825384/D9RoQWq4hzNcuC2xHpmFx3/portfolio-graphic-design-7wu4Q5GgGAgNwE2XmM4nE4.webp" },
  { title: "منصة خدمات طلابية", category: "منصة تعليمية", image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663649825384/D9RoQWq4hzNcuC2xHpmFx3/portfolio-website-design-fBHg5twLHpytJVjxdEAzw6.webp" },
];

const steps = [
  ["01", "تواصل معنا", "أرسل لنا تفاصيل احتياجاتك عبر الموقع أو واتساب"],
  ["02", "تقييم الطلب", "نقيم احتياجاتك ونقدم لك عرض سعر مناسب"],
  ["03", "التنفيذ السريع", "نبدأ العمل فوراً بسرعة واحترافية عالية"],
  ["04", "التسليم والدعم", "نسلمك العمل مع ضمان الجودة والدعم المستمر"],
];

const faqs = [
  ["ما هي خدمات ACADEMIX SOLUTION؟", "نقدم مجموعة شاملة من الخدمات الأكاديمية والتقنية تشمل حل الواجبات والمشاريع والأبحاث والاختبارات والاستشارات والتصميم الجرافيكي وتصميم المواقع والاستضافة."],
  ["كيف يمكنني طلب خدمة؟", "يمكنك طلب خدمة من خلال الموقع بملء نموذج الطلب أو التواصل معنا عبر واتساب مباشرة. سنرد عليك في أسرع وقت ممكن."],
  ["ما هي أسعار الخدمات؟", "تختلف الأسعار حسب نوع الخدمة والمتطلبات. نقدم عروض مخصصة لكل عميل. تواصل معنا للحصول على عرض سعر مناسب."],
  ["هل هناك ضمان على الخدمات؟", "نعم، نضمن رضا العميل 100%. إذا لم تكن راضياً عن الخدمة، سنعيد العمل أو نسترد أموالك."],
  ["كم الوقت المستغرق لإنجاز الطلب؟", "يعتمد الوقت على نوع الخدمة والمتطلبات. معظم الطلبات تنجز خلال 24-48 ساعة. سنخبرك بالوقت المتوقع عند تقديم العرض."],
  ["هل معلوماتي آمنة معكم؟", "نعم، نضمن سرية تامة لجميع معلومات العملاء. لا نشارك أي معلومات مع أطراف ثالثة."],
];

function SystemLabel({ index, label }: { index: string; label: string }) {
  return <div className="system-label"><span className="system-index" aria-hidden="true">{index}</span><span className="signal-matrix" aria-hidden="true"><i /><i /><i /><i /><i /></span><span>{label}</span></div>;
}

function SectionHeader({ index, label, title, accent, body, light = false }: { index: string; label: string; title: string; accent?: string; body: string; light?: boolean }) {
  return <header className={`section-header ${light ? "is-light" : ""}`}><SystemLabel index={index} label={label} /><h2>{title}{accent && <em>{accent}</em>}</h2><p>{body}</p></header>;
}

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
          <a href="#services" onClick={closeMenu}><span>الخدمات</span><small>OFFERINGS</small></a>
          <a href="#about" onClick={closeMenu}><span>عنّا</span><small>ABOUT</small></a>
          <a href="#portfolio" onClick={closeMenu}><span>أعمالنا</span><small>SELECTED</small></a>
          <a href="#how-it-works" onClick={closeMenu}><span>كيف نعمل</span><small>PROCESS</small></a>
          <a href="#faq" onClick={closeMenu}><span>الأسئلة</span><small>FAQ</small></a>
          <button className="button button-primary nav-action" type="button" onClick={() => { closeMenu(); openRequest(); }}>اطلب الخدمة <ArrowLeft size={16} /></button>
        </nav>
        <button className="nav-toggle" type="button" aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"} aria-expanded={menuOpen} onClick={() => setMenuOpen(v => !v)}><span /><span /></button>
      </header>

      <main id="top">
        <section className="studio-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(9,38,49,.18), rgba(9,38,49,.84)), url(${heroImage})` }}>
          <div className="hero-bloom" aria-hidden="true" />
          <div className="hero-route-map" aria-hidden="true"><i /><i /><i /><b /><b /><b /></div>
          <div className="studio-container hero-layout">
            <div className="hero-copy"><SystemLabel index="00" label="ACADEMIX / EDUCATION SOLUTIONS" /><h1>حلول أكاديمية<br />وتقنية <em>متكاملة</em><br />لنجاحك.</h1><p>نحن نقدم حلولاً شاملة تغطي جميع احتياجاتك الأكاديمية والتقنية، من حل الواجبات والمشاريع إلى تصميم المواقع والاستضافة. فريق متخصص وخبرة عميقة لضمان نجاحك.</p><div className="hero-actions"><button className="button button-primary" type="button" onClick={() => openRequest()}>ابدأ من احتياجك <ArrowLeft size={18} /></button><a className="button button-ghost" href="#services">اكتشف الحلول <ArrowUpLeft size={17} /></a></div></div>
            <div className="hero-signal" aria-label="مؤشرات Academix"><div><strong>+1000</strong><span>مشروع مكتمل</span></div><div><strong>+500</strong><span>عميل راضٍ</span></div><div><strong>98%</strong><span>معدل النجاح</span></div></div>
          </div>
          <a className="scroll-cue" href="#services"><span>SCROLL TO EXPLORE</span><i /></a>
        </section>

        <section className="ticker-band" aria-label="مجالات العمل"><div className="ticker-track"><span>ACADEMIC SOLUTIONS</span><b>◆</b><span>WEB DESIGN</span><b>◆</b><span>RESEARCH SUPPORT</span><b>◆</b><span>GRAPHIC DESIGN</span><b>◆</b><span>HOSTING</span><b>◆</b><span aria-hidden="true">ACADEMIC SOLUTIONS</span><b aria-hidden="true">◆</b><span aria-hidden="true">WEB DESIGN</span><b aria-hidden="true">◆</b></div></section>

        <section id="services" className="section section-services"><div className="studio-container"><SectionHeader index="01" label="CORE OFFERINGS" title="مسارات مصممة" accent="حول احتياجك." body="خدمات متكاملة تجمع بين الدعم الأكاديمي والتقني في نقطة انطلاق واحدة." /><div className="service-grid">{services.map(service => <article className="service-card" key={service.number}><div className="service-card-top"><span>{service.number}</span><small>{service.label}</small></div><h3>{service.title}</h3><p>{service.body}</p><div className="tag-row">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div><button className="service-link" type="button" onClick={() => openRequest(service.title)}>اطلب هذه الخدمة <ArrowLeft size={16} /></button></article>)}</div></div></section>

        <section id="about" className="section section-about"><div className="studio-container about-layout"><SectionHeader light index="02" label="WHY ACADEMIX" title="لماذا نحن؟" body="نجمع بين الخبرة والوضوح وسرعة التنفيذ لتقديم تجربة موثوقة في كل طلب." /><div className="feature-grid">{features.map((feature, index) => <div className="feature-item" key={feature}><span>{String(index + 1).padStart(2, "0")}</span><p>{feature}</p><Check size={17} /></div>)}</div></div></section>

        <section className="stat-band" aria-label="إحصاءات Academix"><div className="studio-container stat-grid"><div><strong>+1000</strong><span>مشروع مكتمل</span><small>DELIVERED</small></div><div><strong>+500</strong><span>عميل راضٍ</span><small>CLIENTS</small></div><div><strong>98%</strong><span>معدل النجاح</span><small>QUALITY RATE</small></div><div><strong>24/7</strong><span>دعم العملاء</span><small>SUPPORT</small></div></div></section>

        <section id="portfolio" className="section section-portfolio"><div className="studio-container"><SectionHeader index="03" label="SELECTED WORK" title="أعمالنا" accent="المتميزة." body="نماذج من المسارات التي نعمل عليها في التصميم والتطوير والمحتوى." /><div className="portfolio-grid">{portfolioItems.map((item, index) => <article className={`portfolio-card portfolio-card-${index + 1}`} key={`${item.title}-${index}`}><img src={item.image} alt={item.title} loading="lazy" /><div className="portfolio-overlay"><span>{item.category}</span><h3>{item.title}</h3><ArrowUpLeft size={20} /></div></article>)}</div></div></section>

        <section id="how-it-works" className="section section-process"><div className="studio-container process-layout"><SectionHeader light index="04" label="WORKFLOW" title="كيف" accent="نعمل؟" body="عملية واضحة وسلسة تبدأ من احتياجك وتنتهي بتسليم مدعوم." /><ol className="process-list">{steps.map(([number, title, body]) => <li key={number}><div className="process-number">{number}</div><div><h3>{title}</h3><p>{body}</p></div></li>)}</ol></div></section>

        <section id="faq" className="section section-faq"><div className="studio-container faq-layout"><SectionHeader index="05" label="COMMON QUESTIONS" title="أسئلة" accent="شائعة." body="إجابات مباشرة على أكثر الأسئلة شيوعًا حول خدمات ACADEMIX SOLUTION." /><div className="faq-list">{faqs.map(([question, answer], index) => <details key={question} open={index === 0}><summary><span>{question}</span><ChevronDown size={19} /></summary><p>{answer}</p></details>)}</div></div></section>

        <section id="contact" className="contact-cta"><div className="cta-bloom" aria-hidden="true" /><div className="studio-container cta-layout"><div><SystemLabel index="06" label="CONTACT ACADEMIX" /><h2>تواصل <em>معنا.</em></h2><p>نحن هنا للإجابة على جميع استفساراتك والمساعدة في احتياجاتك.</p><button className="button button-primary" type="button" onClick={() => openRequest()}>اطلب الخدمة الآن <ArrowLeft size={18} /></button></div><div className="contact-list"><a href="tel:+967739750294"><small>PHONE</small><span>+967 739 750 294</span></a><a href="mailto:academicx.solution@gmail.com"><small>EMAIL</small><span>academicx.solution@gmail.com</span></a><a href="https://t.me/AcademicxSolution" target="_blank" rel="noreferrer"><small>TELEGRAM</small><span>AcademicxSolution</span></a><a href="https://wa.me/967739750294" target="_blank" rel="noreferrer"><small>WHATSAPP</small><span>تواصل معنا مباشرة</span></a></div></div></section>
      </main>

      <footer className="studio-footer"><div className="studio-container footer-top"><div className="footer-identity"><img src={brandLogo} alt="Academix Solution" /><p>حلول أكاديمية وتقنية متكاملة لنجاحك.</p><a href="mailto:academicx.solution@gmail.com">academicx.solution@gmail.com</a></div><div className="footer-links"><strong>الموقع</strong><a href="#services">الخدمات <small>OFFERINGS</small></a><a href="#portfolio">أعمالنا <small>SELECTED</small></a><a href="#how-it-works">كيف نعمل <small>PROCESS</small></a></div><div className="footer-links"><strong>المعلومات</strong><Link href="/privacy">سياسة الخصوصية <small>PRIVACY</small></Link><Link href="/terms">شروط الاستخدام <small>TERMS</small></Link><a href="#top">العودة للأعلى <small>TOP</small></a></div></div><div className="studio-container footer-bottom"><span>© 2026 Academix Solution. جميع الحقوق محفوظة.</span><small>ACADEMIX / EDUCATION SOLUTIONS</small></div></footer>

      <RequestModal isOpen={requestOpen} onClose={() => setRequestOpen(false)} serviceName={selectedService} />
    </div>
  );
}
