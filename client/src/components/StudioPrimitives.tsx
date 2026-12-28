/* Shared layout primitives: container, section heading, button, stat, and the logo's light beam. */
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";

type ContainerProps = HTMLAttributes<HTMLDivElement> & { children: ReactNode };
export function Container({ className = "", children, ...props }: ContainerProps) { return <div className={`studio-container ${className}`} {...props}>{children}</div>; }

export function SectionHeading({ title, description }: { title: string; description?: string }) { return <header className="section-heading"><h2>{title}</h2>{description && <p>{description}</p>}</header>; }

export function Beam() { return <div className="beam" aria-hidden="true" />; }

type ButtonVariant = "primary" | "secondary";
type SharedButtonProps = { variant?: ButtonVariant; children: ReactNode; className?: string };
type StudioButtonProps = SharedButtonProps & (ButtonHTMLAttributes<HTMLButtonElement> | AnchorHTMLAttributes<HTMLAnchorElement>);
export function StudioButton({ variant = "primary", className = "", children, ...props }: StudioButtonProps) {
  const classes = `studio-button studio-button-${variant} ${className}`;
  if ("href" in props && props.href) return <a className={classes} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>{children}</a>;
  return <button className={classes} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>{children}</button>;
}

export function Stat({ value, label }: { value: string; label: string }) { return <div className="studio-stat"><strong dir="ltr">{value}</strong><span>{label}</span></div>; }
