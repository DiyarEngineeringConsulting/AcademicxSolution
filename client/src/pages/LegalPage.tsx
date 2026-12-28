/* Design direction: Academix Sapphire Studio — Arabic legal reading, misty ivory document, approved mark, and signal-matrix motif. */
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Beam } from "@/components/StudioPrimitives";
import { brandLogo } from "@/data/academix";

type LegalSection = { title: string; body?: string; items?: string[] };

type LegalPageProps = {
  title: string;
  sections: LegalSection[];
  children?: ReactNode;
};


export default function LegalPage({ title, sections, children }: LegalPageProps) {
  return (
    <main className="legal-page" dir="rtl">
      <header className="legal-header">
        <Link className="legal-brand" href="/"><img src={brandLogo} alt="Academix Solution" /></Link>
        <Link className="legal-back" href="/"><ArrowRight size={17} /> العودة إلى الرئيسية</Link>
      </header>
      <section className="legal-hero"><h1>{title}</h1><p>هذه الصفحة جزء من موقع ACADEMIX SOLUTION وتعرض النص المعتمد في المصدر السابق.</p><Beam /></section>
      <article className="legal-document">
        {sections.map(section => <section key={section.title}><h2>{section.title}</h2>{section.body && <p>{section.body}</p>}{section.items && <ul>{section.items.map(item => <li key={item}>{item}</li>)}</ul>}</section>)}
        {children}
        <div className="legal-updated">آخر تحديث: 16 أغسطس 2026</div>
      </article>
      <footer className="legal-footer"><span>© 2026 Academix Solution EDU</span><div><Link href="/privacy">سياسة الخصوصية</Link><Link href="/terms">شروط الاستخدام</Link></div></footer>
    </main>
  );
}
