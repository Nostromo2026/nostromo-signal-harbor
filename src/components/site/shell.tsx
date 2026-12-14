import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight, Menu, X, Globe, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "./language";
import { nav, text, type Language } from "@/lib/site-data";
import logo from "@/assets/nostromo-logo.jpg.asset.json";
import { assetUrl } from "@/lib/asset-url";
export function Logo() {
  return (
    <span className="brand-logo">
      <span className="logo-crop">
        <img src={assetUrl(logo.url)} alt="Логотип NOSTROMO" />
      </span>
      <span className="logo-type">
        NOSTROMO<small>GLOBAL IT SOLUTIONS</small>
      </span>
    </span>
  );
}
export function Shell({ children }: { children: ReactNode }) {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = useLocation({ select: (l) => l.pathname });
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 30);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    setOpen(false);
  }, [path]);
  return (
    <>
      <header className={`site-header ${scrolled || path !== "/" || open ? "header-solid" : ""}`}>
        <div className="header-inner">
          <Link to="/" aria-label="NOSTROMO — главная">
            <Logo />
          </Link>
          <nav className="desktop-nav" aria-label="Основная навигация">
            {nav.map(([to, ru, en, uz]) => (
              <Link key={to} to={to} className={path === to ? "active" : ""}>
                {text(lang, ru, en, uz)}
              </Link>
            ))}
          </nav>
          <div className="header-tools">
            <div className="language-switch">
              <Globe size={13} />
              <select
                aria-label="Язык / Language"
                value={lang}
                onChange={(e) => setLang(e.target.value as Language)}
              >
                {(["RU", "EN", "UZ"] as const).map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </select>
            </div>
            <Button asChild className="header-cta">
              <Link
                to="/contacts"
                aria-label={text(
                  lang,
                  "Обсудить проект",
                  "Discuss a project",
                  "Loyihani muhokama qilish",
                )}
                title={text(
                  lang,
                  "Обсудить проект",
                  "Discuss a project",
                  "Loyihani muhokama qilish",
                )}
              >
                <span className="header-cta-label">
                  {text(lang, "Обсудить проект", "Discuss a project", "Loyihani muhokama qilish")}
                </span>
                <ArrowUpRight />
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="mobile-toggle"
              aria-label={open ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {open && (
          <nav id="mobile-navigation" className="mobile-nav" aria-label="Мобильная навигация">
            {nav.map(([to, ru, en, uz]) => (
              <Link key={to} to={to} onClick={() => setOpen(false)}>
                {text(lang, ru, en, uz)}
                <ArrowUpRight size={18} />
              </Link>
            ))}
          </nav>
        )}
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <div className="container footer-top">
          <div>
            <Link to="/">
              <Logo />
            </Link>
            <p>
              Technology Integration &<br />
              Digital Infrastructure
            </p>
          </div>
          <div className="footer-links">
            {nav.slice(1).map(([to, ru, en, uz]) => (
              <Link key={to} to={to}>
                {text(lang, ru, en, uz)}
              </Link>
            ))}
          </div>
          <div className="footer-contact">
            <a href="mailto:info@nostromo.uz">
              info@nostromo.uz <ArrowUpRight size={16} />
            </a>
            <a href="tel:+998903706595">+998 90 370-65-95</a>
            <span>
              {text(lang, "Ташкент, Узбекистан", "Tashkent, Uzbekistan", "Toshkent, Oʻzbekiston")}
            </span>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>
            © 2026 NOSTROMO.{" "}
            {text(
              lang,
              "Все права защищены.",
              "All rights reserved.",
              "Barcha huquqlar himoyalangan.",
            )}
          </span>
          <span>Technology. Connected.</span>
        </div>
      </footer>
    </>
  );
}
export function ProjectCTA() {
  const { lang } = useLanguage();
  return (
    <section className="project-cta">
      <div className="container cta-inner">
        <div>
          <span className="eyebrow">LET’S BUILD WHAT’S NEXT</span>
          <h2>
            {text(
              lang,
              "Ваш следующий технологический проект начинается здесь.",
              "Your next technology project starts here.",
              "Keyingi texnologik loyihangiz shu yerda boshlanadi.",
            )}
          </h2>
          <p>
            {text(
              lang,
              "Расскажите о задачах бизнеса. Найдём решение вместе.",
              "Tell us about your business challenges. Let’s find a solution together.",
              "Biznes vazifalaringiz haqida ayting. Birgalikda yechim topamiz.",
            )}
          </p>
        </div>
        <Button asChild variant="secondary" className="cta-button">
          <Link to="/contacts">
            {text(lang, "Связаться с нами", "Get in touch", "Biz bilan bogʻlaning")}
            <ArrowUpRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}
export function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-heading container">
      <span className="eyebrow">
        <span className="tiny-square" />
        {eyebrow}
      </span>
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  );
}
export function SectionLink({
  to,
  label,
}: {
  to:
    "/solutions" | "/about" | "/partners" | "/projects" | "/contacts" | "/services" | "/industries";
  label: string;
}) {
  return (
    <Button asChild variant="ghost" className="section-link">
      <Link to={to}>
        {label}
        <ArrowRight />
      </Link>
    </Button>
  );
}
