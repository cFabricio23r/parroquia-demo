"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV = [
  { href: "/sitio", label: "Inicio" },
  { href: "/sitio/horarios", label: "Horarios" },
  { href: "/sitio/sectores", label: "Sectores" },
  { href: "/sitio/grupos", label: "Grupos" },
  { href: "/sitio/eventos", label: "Eventos" },
  { href: "/sitio/radio", label: "Radio" },
  { href: "/sitio/noticias", label: "Noticias" },
  { href: "/sitio/contacto", label: "Contacto" },
];

function Mark() {
  return (
    <span className="mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M12 2.5 8.5 6v3.2c-1.6.5-3 1.4-3 1.4V21h6.5V2.5Z" fill="#fff" opacity={0.95} />
        <path d="M12 2.5 15.5 6v3.2c1.6.5 3 1.4 3 1.4V21H12V2.5Z" fill="#fff" opacity={0.72} />
        <path d="M12 0v6M9.6 3h4.8" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    </span>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile drawer whenever the route changes.
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) =>
    href === "/sitio" ? pathname === "/sitio" : pathname.startsWith(href);

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span className="loc">Ciudad Arce, La Libertad · El Salvador</span>
          <div className="links">
            <a href="#" aria-label="Facebook">Facebook</a>
            <a href="#" aria-label="YouTube">YouTube</a>
            <Link href="/sitio/contacto">WhatsApp</Link>
            <Link href="/sitio/radio" className="live-pill">
              <span className="live-dot" /> Radio en vivo
            </Link>
          </div>
        </div>
      </div>

      <header className={`nav${scrolled ? " scrolled" : ""}`} id="nav">
        <div className="wrap">
          <Link href="/sitio" className="brand">
            <Mark />
            <span className="txt">
              <b>Inmaculada Concepción</b>
              <span>Parroquia · Ciudad Arce</span>
            </span>
          </Link>
          <nav className="menu" aria-label="Principal">
            {NAV.map((i) => (
              <Link key={i.href} href={i.href} className={isActive(i.href) ? "active" : undefined}>
                {i.label}
              </Link>
            ))}
          </nav>
          <Link href="/sitio/horarios" className="btn btn-primary nav-cta">
            Ver horarios
          </Link>
          <button
            className="nav-toggle"
            aria-label="Abrir menú"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="var(--blue)" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      <div
        className={`drawer-backdrop${open ? " open" : ""}`}
        onClick={() => setOpen(false)}
      />
      <aside className={`drawer${open ? " open" : ""}`} aria-label="Menú móvil">
        <button className="x" aria-label="Cerrar menú" onClick={() => setOpen(false)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="m6 6 12 12M18 6 6 18" stroke="var(--text)" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </button>
        <nav>
          {NAV.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              style={isActive(i.href) ? { background: "var(--blue-tint)", color: "var(--blue)" } : undefined}
            >
              {i.label}
            </Link>
          ))}
        </nav>
        <Link href="/horarios" className="btn btn-primary btn-block">
          Ver horarios de misa
        </Link>
      </aside>
    </>
  );
}
