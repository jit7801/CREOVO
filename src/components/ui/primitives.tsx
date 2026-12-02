import type { ComponentPropsWithoutRef, ReactNode } from "react";

export function ButtonLink({ className = "", ...props }: ComponentPropsWithoutRef<"a">) {
  return <a className={`button button-primary ${className}`} {...props} />;
}

export function Surface({ className = "", ...props }: ComponentPropsWithoutRef<"div">) {
  return <div className={`surface ${className}`} {...props} />;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="eyebrow"><span aria-hidden="true" className="eyebrow-dot" />{children}</span>;
}

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "accent" | "success" }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}
