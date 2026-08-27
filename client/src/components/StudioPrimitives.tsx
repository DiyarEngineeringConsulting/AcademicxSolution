/* Design direction: Academix Sapphire Studio — reusable bilingual heading, constrained layout, buttons, cards, ticker, and stat primitives. */
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";

type ContainerProps = HTMLAttributes<HTMLDivElement> & { children: ReactNode };
export function Container({ className = "", children, ...props }: ContainerProps) { return <div className={`studio-container ${className}`} {...props}>{children}</div>; }

type HeadingProps = { index: string; eyebrow: string; title: ReactNode; description?: string; tone?: "dark" | "light"; className?: string };
export function BilingualHeading({ index, eyebrow, title, description, tone = "dark", className = "" }: HeadingProps) { return <header className={`bilingual-heading bilingual-heading-${tone} ${className}`}><div className="system-label" dir="ltr"><span className="system-index">{index}</span><span className="signal-matrix" aria-hidden="true"><i /><i /><i /><i /></span><span>{eyebrow}</span></div><h2>{title}</h2>{description && <p>{description}</p>}</header>; }

type CardProps = HTMLAttributes<HTMLElement> & { children: ReactNode };
export function Card({ className = "", children, ...props }: CardProps) { return <article className={`studio-card ${className}`} {...props}>{children}</article>; }

type ButtonVariant = "primary" | "secondary" | "ghost";
type SharedButtonProps = { variant?: ButtonVariant; children: ReactNode; className?: string };
type StudioButtonProps = SharedButtonProps & (ButtonHTMLAttributes<HTMLButtonElement> | AnchorHTMLAttributes<HTMLAnchorElement>);
export function StudioButton({ variant = "primary", className = "", children, ...props }: StudioButtonProps) {
  const classes = `studio-button studio-button-${variant} ${className}`;
  if ("href" in props && props.href) return <a className={classes} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>{children}</a>;
  return <button className={classes} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>{children}</button>;
}

export function Ticker({ items }: { items: string[] }) { const doubled = [...items, ...items]; return <section className="studio-ticker" aria-label="مجالات العمل"><div className="ticker-track">{doubled.map((item, index) => <span key={`${item}-${index}`} dir="ltr">{item}<b aria-hidden="true">◆</b></span>)}</div></section>; }
export function Stat({ value, label, caption }: { value: string; label: string; caption: string }) { return <div className="studio-stat"><strong dir="ltr">{value}</strong><span>{label}</span><small dir="ltr">{caption}</small></div>; }
