import { type ReactNode, useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Bike,
  Check,
  ChevronDown,
  Flame,
  Gift,
  Instagram,
  LifeBuoy,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Wallet,
  X,
} from "lucide-react";

import heroImg from "@/assets/hero-entregador.jpg";
import logoImg from "@/assets/entrego-logo-white.png";
import { Button } from "@/components/ui/button";
import {
  about,
  advantages,
  brand,
  company,
  faqs,
  INSTAGRAM_URL,
  meiAdvantages,
  regions,
  regionsHeading,
  steps,
  supportBases,
  vehicleRequirements,
  WHATSAPP_URL,
  whatsappContacts,
} from "@/lib/site-content";

const advantageIcons = {
  demand: Flame,
  payout: Wallet,
  promo: Gift,
  base: LifeBuoy,
} as const;

const nav = [
  { id: "vantagens", href: "#vantagens", label: "Vantagens" },
  { id: "requisitos", href: "#requisitos", label: "Requisitos" },
  { id: "como-funciona", href: "#como-funciona", label: "Como fazer parte" },
  { id: "regioes", href: "#regioes", label: "Regiões" },
  { id: "bases-de-apoio", href: "#bases-de-apoio", label: "Bases de Apoio" },
  { id: "duvidas", href: "#duvidas", label: "Dúvidas" },
  { id: "quem-somos", href: "#quem-somos", label: "Quem somos" },
] as const;

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function WhatsAppLink({
  href = WHATSAPP_URL,
  children,
  variant = "whatsapp",
  size = "xl",
}: {
  href?: string;
  children: ReactNode;
  variant?: "whatsapp" | "royal" | "glass";
  size?: "xl" | "lg" | "default";
}) {
  return (
    <Button asChild variant={variant} size={size}>
      <a href={href} target="_blank" rel="noreferrer noopener">
        <MessageCircle aria-hidden />
        {children}
      </a>
    </Button>
  );
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p
      className={`font-display text-xs font-semibold uppercase tracking-[0.22em] ${light ? "text-mint" : "text-teal"}`}
    >
      {children}
    </p>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);

      const scrollPos = window.scrollY + 140;
      let current = "";
      for (const item of nav) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-primary-foreground/10 bg-navy/92 py-3 shadow-card backdrop-blur-md"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" aria-label={brand.name} className="shrink-0">
          <img
            src={logoImg}
            alt={brand.name}
            width={535}
            height={190}
            className={`w-auto transition-all duration-300 ${scrolled ? "h-9 sm:h-10" : "h-11 sm:h-12"}`}
          />
        </a>
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-1 text-sm font-medium text-primary-foreground/80 xl:flex"
        >
          {nav.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-2 transition-colors ${
                  isActive
                    ? "bg-primary-foreground/12 text-mint"
                    : "hover:text-mint"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
        <div className="flex items-center gap-3">
          <WhatsAppLink variant={scrolled ? "whatsapp" : "glass"} size="default">
            WhatsApp
          </WhatsAppLink>
          <button
            type="button"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground backdrop-blur transition-colors hover:border-mint hover:text-mint xl:hidden"
          >
            {menuOpen ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-nav"
          aria-label="Navegação mobile"
          className="mx-5 mt-3 rounded-2xl border border-primary-foreground/15 bg-navy/95 p-4 text-primary-foreground shadow-card backdrop-blur-md sm:mx-8 xl:hidden"
        >
          <ul className="divide-y divide-primary-foreground/10">
            {nav.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center justify-between px-3 py-3.5 text-sm font-medium transition-colors ${
                      isActive ? "text-mint" : "text-primary-foreground/90 hover:text-mint"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="size-4 opacity-60" aria-hidden />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-hero text-primary-foreground">
      <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:pb-28 lg:pt-40">
        <div className="animate-rise">
          <h1 className="text-[2.3rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">
            {brand.headline}
            <span className="block text-mint">{brand.modes}</span>
          </h1>
          <p className="mt-6 max-w-md text-lg text-primary-foreground/75">
            Escolha a sua região e fale com a gente pelo WhatsApp.
          </p>
          <ul className="mt-8 grid items-stretch gap-3 sm:grid-cols-3">
            {whatsappContacts.map((c) => (
              <li key={c.uf} className="flex">
                <a
                  href={c.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex h-full w-full items-center justify-between gap-3 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/10 px-4 py-4 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-mint hover:bg-primary-foreground/15"
                >
                  <span>
                    <span className="block font-display text-xl font-bold">{c.uf} WhatsApp</span>
                    <span className="block text-xs uppercase tracking-widest text-primary-foreground/65">
                      {c.base}
                    </span>
                  </span>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-mint text-navy transition-transform group-hover:rotate-45">
                    <ArrowUpRight className="size-4" aria-hidden />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div
            className="absolute -bottom-4 -right-4 h-full w-full rounded-[2rem] border-2 border-mint/70"
            aria-hidden
          />
          <img
            src={heroImg}
            alt="Entregador sorrindo ao lado da moto, com mochila de entregas azul"
            width={1152}
            height={1440}
            className="relative aspect-[4/5] w-full rounded-[2rem] object-cover shadow-card"
          />
        </div>
      </div>
    </section>
  );
}

function Advantages() {
  return (
    <section id="vantagens" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
      <Reveal>
        <Eyebrow>Por que rodar com a gente</Eyebrow>
        <h2 className="mt-3 text-4xl font-bold sm:text-5xl">Vantagens</h2>
        <ul className="mt-12 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((a, i) => {
            const Icon = advantageIcons[a.icon];
            return (
              <li
                key={a.title + i}
                className="group relative flex h-full min-h-[260px] flex-col overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-card transition-transform hover:-translate-y-1"
              >
                <span className="relative z-10 grid size-12 shrink-0 place-items-center rounded-full bg-royal-gradient text-primary-foreground">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="relative z-10 mt-10 text-2xl font-bold leading-tight text-navy">
                  {a.title}
                </h3>
                {a.note ? (
                  <span className="relative z-10 mt-4 inline-block w-fit rounded-full bg-mint/45 px-3.5 py-1.5 text-xs font-semibold leading-snug text-forest">
                    {a.note}
                  </span>
                ) : null}
                <span
                  className="pointer-events-none absolute -right-1 -top-4 select-none font-display text-8xl font-extrabold text-royal/10"
                  aria-hidden
                >
                  {i + 1}
                </span>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}

function Mei() {
  return (
    <section className="bg-mint-soft">
      <Reveal className="mx-auto grid max-w-6xl items-start gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:py-24">
        <div>
          <Eyebrow>Microempreendedor individual</Eyebrow>
          <h2 className="mt-3 text-4xl font-bold text-forest sm:text-5xl">Vantagens MEI</h2>
          <div className="mt-8">
            <WhatsAppLink variant="royal">Quero saber mais</WhatsAppLink>
          </div>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {meiAdvantages.map((item) => (
            <li key={item} className="flex items-start gap-4 rounded-2xl bg-card p-6 shadow-card">
              <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-mint text-navy">
                <Check className="size-4" aria-hidden />
              </span>
              <span className="text-lg font-medium leading-snug">{item}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

function Requirements() {
  return (
    <section id="requisitos" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>O que você precisa</Eyebrow>
            <h2 className="mt-3 text-4xl font-bold sm:text-5xl">Requisitos para rodar</h2>
          </div>
          <WhatsAppLink variant="royal" size="lg">
            Tirar dúvida no WhatsApp
          </WhatsAppLink>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {vehicleRequirements.map((req) => (
            <div
              key={req.id}
              className="flex flex-col rounded-3xl border border-border bg-card p-8 shadow-card"
            >
              <div className="flex items-center gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-royal-gradient text-primary-foreground">
                  <Bike className="size-5" aria-hidden />
                </span>
                <div>
                  <h3 className="text-2xl font-bold">{req.title}</h3>
                  <p className="text-sm text-foreground/65">{req.subtitle}</p>
                </div>
              </div>
              <ul className="mt-8 divide-y divide-border">
                {req.items.map((item, idx) => (
                  <li key={item} className="flex items-start gap-4 py-4 first:pt-0 last:pb-0">
                    <span className="font-display text-sm font-bold text-royal">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-base leading-snug text-foreground/85">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function Steps() {
  return (
    <section id="como-funciona" className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 lg:pb-28">
      <Reveal>
        <Eyebrow>Passo a passo</Eyebrow>
        <h2 className="mt-3 text-4xl font-bold sm:text-5xl">Como fazer parte?</h2>
        <ol className="mt-12 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => {
            const last = i === steps.length - 1;
            return (
              <li
                key={s.strong}
                className={`flex h-full flex-col rounded-3xl p-7 ${last ? "bg-mint text-navy shadow-glow" : "bg-royal-gradient text-primary-foreground"}`}
              >
                <span className="font-display text-6xl font-extrabold opacity-40">{i + 1}</span>
                <p className="mt-8 text-base opacity-80">{s.lead}</p>
                <p className="font-display text-3xl font-bold tracking-tight">{s.strong}</p>
              </li>
            );
          })}
        </ol>
      </Reveal>
    </section>
  );
}

function Regions() {
  const [activeId, setActiveId] = useState<string>(regions[0]?.id ?? "");
  const active = regions.find((r) => r.id === activeId) ?? regions[0];

  if (!active) {
    return null;
  }

  const contact = active.uf ? whatsappContacts.find((c) => c.uf === active.uf) : undefined;
  const tabId = (id: string) => `region-tab-${id}`;
  const panelId = (id: string) => `region-panel-${id}`;

  return (
    <section id="regioes" className="relative overflow-hidden bg-hero text-primary-foreground">
      <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden />
      <Reveal className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <Eyebrow light>Regiões disponíveis para rodar</Eyebrow>
        <h2 className="mt-3 max-w-2xl text-4xl font-bold sm:text-5xl">{regionsHeading}</h2>
        <div role="tablist" aria-label="Regiões" className="mt-10 flex flex-wrap gap-2">
          {regions.map((r) => {
            const selected = r.id === active.id;
            return (
              <button
                key={r.id}
                id={tabId(r.id)}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={panelId(r.id)}
                onClick={() => setActiveId(r.id)}
                className={`cursor-pointer rounded-full px-5 py-2.5 font-display text-sm font-semibold transition-colors ${
                  selected
                    ? "bg-mint text-navy"
                    : "border border-primary-foreground/20 text-primary-foreground/80 hover:border-mint hover:text-mint"
                }`}
              >
                {r.name}
              </button>
            );
          })}
        </div>
        <div
          role="tabpanel"
          id={panelId(active.id)}
          aria-labelledby={tabId(active.id)}
          key={active.id}
          className="animate-rise mt-8 rounded-3xl border border-primary-foreground/15 bg-primary-foreground/10 p-6 backdrop-blur sm:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="text-3xl font-bold">
              {active.name}
              {active.uf ? <span className="text-mint"> · {active.uf}</span> : null}
            </h3>
            <WhatsAppLink href={contact?.href ?? WHATSAPP_URL} size="lg">
              {active.uf ? `${active.uf} WhatsApp` : "WhatsApp"}
            </WhatsAppLink>
          </div>
          {active.groups.map((group, gi) => (
            <div key={group.title ?? gi} className="mt-8">
              {group.title ? (
                <h4 className="mb-4 border-b border-primary-foreground/15 pb-2 font-display text-sm font-semibold uppercase tracking-widest text-mint">
                  {group.title}
                </h4>
              ) : null}
              <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item, ii) => (
                  <li key={item.name + ii} className="flex items-start gap-3 text-primary-foreground/90">
                    <MapPin className="mt-1 size-4 shrink-0 text-mint" aria-hidden />
                    <span>
                      {item.name}
                      {item.detail ? (
                        <span className="block text-sm text-primary-foreground/60">
                          {item.detail}
                        </span>
                      ) : null}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function SupportBases() {
  return (
    <section id="bases-de-apoio" className="bg-mint-soft">
      <Reveal className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <Eyebrow>Onde encontrar a gente</Eyebrow>
        <h2 className="mt-3 text-4xl font-bold text-forest sm:text-5xl">Bases de Apoio</h2>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2">
          {supportBases.map((base) => (
            <li
              key={base.name}
              className="flex flex-col justify-between gap-6 rounded-3xl bg-card p-7 shadow-card transition-transform hover:-translate-y-0.5"
            >
              <div className="flex items-start gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-royal-gradient text-primary-foreground">
                  <MapPin className="size-5" aria-hidden />
                </span>
                <div>
                  <h3 className="text-2xl font-bold text-navy">{base.name}</h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-foreground/60">
                    {base.city} · {base.uf}
                  </p>
                </div>
              </div>
              <div>
                <Button asChild variant="royal" size="default">
                  <a href={base.mapsUrl} target="_blank" rel="noreferrer noopener">
                    <MapPin aria-hidden />
                    Ver no Google Maps
                  </a>
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="duvidas" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
      <Reveal className="grid items-start gap-12 lg:grid-cols-[0.75fr_1.25fr]">
        <aside className="lg:sticky lg:top-28">
          <Eyebrow>Perguntas frequentes</Eyebrow>
          <h2 className="mt-3 text-4xl font-bold sm:text-5xl">Tire suas dúvidas</h2>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-foreground/70">
            Ficou com alguma pergunta sobre cadastro, turnos ou repasses? Nossa equipe responde rápido pelo WhatsApp.
          </p>
          <div className="mt-8">
            <WhatsAppLink variant="royal" size="lg">
              Falar com a equipe
            </WhatsAppLink>
          </div>
        </aside>
        <div className="divide-y divide-border rounded-3xl border border-border bg-card px-6 shadow-card sm:px-8">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;
            const panelId = `faq-panel-${i}`;
            const buttonId = `faq-button-${i}`;
            return (
              <div key={item.question} className="py-5">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-display text-sm font-bold text-royal">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-lg font-bold text-navy sm:text-xl">
                      {item.question}
                    </span>
                  </span>
                  <span
                    className={`grid size-9 shrink-0 place-items-center rounded-full border border-border text-navy transition-transform duration-200 ${
                      isOpen ? "rotate-180 border-royal bg-royal text-primary-foreground" : ""
                    }`}
                  >
                    <ChevronDown className="size-4" aria-hidden />
                  </span>
                </button>
                {isOpen ? (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="animate-rise mt-4 pl-9 text-base leading-relaxed text-foreground/75"
                  >
                    {item.answer}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}

function About() {
  return (
    <section id="quem-somos" className="border-t border-border bg-card">
      <Reveal className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.6fr_1.4fr]">
          <div>
            <Eyebrow>A franquia</Eyebrow>
            <h2 className="mt-3 text-4xl font-bold sm:text-5xl">Quem somos?</h2>
          </div>
          <div>
            <p className="text-xl leading-relaxed text-foreground/85 sm:text-2xl sm:leading-relaxed">
              {about}
            </p>
            <div className="mt-10">
              <WhatsAppLink variant="royal">Chame no WhatsApp</WhatsAppLink>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-hero text-primary-foreground">
      <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden />
      <Reveal className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="max-w-2xl">
          <Eyebrow light>Comece agora</Eyebrow>
          <h2 className="mt-3 text-4xl font-bold sm:text-5xl">
            Escolha sua cidade e venha rodar com a EntreGô Sumarezinho
          </h2>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-3">
          {whatsappContacts.map((c) => (
            <li key={c.uf}>
              <a
                href={c.href}
                target="_blank"
                rel="noreferrer noopener"
                className="group flex items-center justify-between gap-4 rounded-3xl border border-primary-foreground/15 bg-primary-foreground/10 p-6 backdrop-blur transition-all hover:-translate-y-1 hover:border-mint hover:bg-primary-foreground/15"
              >
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-widest text-mint">
                    {c.base}
                  </span>
                  <span className="mt-1 block font-display text-2xl font-bold">
                    {c.uf} WhatsApp
                  </span>
                </div>
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-mint text-navy transition-transform group-hover:rotate-45">
                  <ArrowUpRight className="size-5" aria-hidden />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-primary-foreground/10 bg-navy text-primary-foreground">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1fr_1.2fr_auto]">
        <img
          src={logoImg}
          alt={brand.name}
          width={535}
          height={190}
          className="h-14 w-auto"
        />
        <address className="space-y-2 text-sm not-italic text-primary-foreground/70">
          <p className="font-semibold text-primary-foreground">{company.legalName}</p>
          <p>{company.address}</p>
          <p>CNPJ: {company.cnpj}</p>
          <p>
            <a
              href={`mailto:${company.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-mint"
            >
              <Mail className="size-4" aria-hidden />
              {company.email}
            </a>
          </p>
        </address>
        <div className="flex gap-3">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="WhatsApp"
            className="grid size-11 place-items-center rounded-full border border-primary-foreground/20 transition-colors hover:border-mint hover:text-mint"
          >
            <MessageCircle className="size-5" aria-hidden />
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Instagram"
            className="grid size-11 place-items-center rounded-full border border-primary-foreground/20 transition-colors hover:border-mint hover:text-mint"
          >
            <Instagram className="size-5" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <a
      href="#top"
      aria-label="Voltar ao topo"
      className="fixed bottom-6 right-6 z-40 grid size-12 place-items-center rounded-full bg-royal-gradient text-primary-foreground shadow-card transition-transform hover:-translate-y-0.5 hover:shadow-glow"
    >
      <ArrowUp className="size-5" aria-hidden />
    </a>
  );
}

export function App() {
  return (
    <div className="relative min-h-screen">
      <Header />
      <main>
        <Hero />
        <Advantages />
        <Mei />
        <Requirements />
        <Steps />
        <Regions />
        <SupportBases />
        <Faq />
        <About />
        <FinalCta />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
