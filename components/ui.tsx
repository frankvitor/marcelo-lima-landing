import { linkWhatsApp, type Oferta } from "@/content/site";

export function Section({
  id,
  children,
  className = "",
  tone = "base",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
  tone?: "base" | "alt" | "deep";
}) {
  const bg = {
    base: "bg-navy-900",
    alt: "bg-navy-800/40",
    deep: "bg-navy-950",
  }[tone];
  return (
    <section id={id} className={`${bg} px-5 py-16 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">
      {children}
    </p>
  );
}

export function Heading({
  children,
  eyebrow,
  sub,
  center = true,
}: {
  children: React.ReactNode;
  eyebrow?: string;
  sub?: string;
  center?: boolean;
}) {
  return (
    <div className={`mb-10 sm:mb-14 ${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="font-serif text-3xl leading-tight text-white sm:text-4xl">{children}</h2>
      {sub && <p className="mt-4 text-base text-mist/90 sm:text-lg">{sub}</p>}
    </div>
  );
}

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.2-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.46 9.48-9.46 2.53 0 4.9.99 6.7 2.78a9.4 9.4 0 0 1 2.77 6.69c0 5.22-4.25 9.46-9.47 9.46zm8.06-17.52A11.32 11.32 0 0 0 12.04.64C5.76.64.65 5.75.65 12.03c0 2.01.52 3.97 1.52 5.7L.55 23.64l6.05-1.59a11.37 11.37 0 0 0 5.43 1.38h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.33-8.06z" />
    </svg>
  );
}

export function CtaWhatsApp({
  oferta = "geral",
  children,
  variant = "gold",
  className = "",
}: {
  oferta?: Oferta;
  children: React.ReactNode;
  variant?: "gold" | "outline";
  className?: string;
}) {
  const styles =
    variant === "gold"
      ? "bg-gold-400 text-navy-950 hover:bg-gold-300 shadow-lg shadow-gold-500/20"
      : "border border-gold-400/60 text-gold-300 hover:bg-gold-400/10";
  return (
    <a
      href={linkWhatsApp(oferta)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-center text-sm font-semibold transition sm:text-base ${styles} ${className}`}
    >
      <WhatsAppIcon />
      {children}
    </a>
  );
}

export function Check({ className = "h-5 w-5 text-mint" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path
        fillRule="evenodd"
        d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.58l7.3-7.3a1 1 0 0 1 1.4 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function Cross({ className = "h-5 w-5 text-coral" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path
        fillRule="evenodd"
        d="M4.3 4.3a1 1 0 0 1 1.4 0L10 8.58l4.3-4.3a1 1 0 1 1 1.4 1.42L11.42 10l4.3 4.3a1 1 0 0 1-1.42 1.4L10 11.42l-4.3 4.3a1 1 0 0 1-1.4-1.42L8.58 10l-4.3-4.3a1 1 0 0 1 0-1.4z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function NumberBadge({ n }: { n: number }) {
  return (
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-400/60 font-serif text-gold-300">
      {n}
    </span>
  );
}
