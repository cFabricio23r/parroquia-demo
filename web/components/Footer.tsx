import Link from "next/link";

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

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="radio-bar">
          <span className="lbl">
            <span className="live-dot" /> Radio parroquial en vivo
          </span>
          <span className="desc">
            Reflexiones, música católica, avisos y voces de la comunidad.
          </span>
          <Link href="/sitio/radio" className="now">
            Hoy: Evangelio del día · 6:00 p.m. →
          </Link>
        </div>

        <div className="footer-top">
          <div>
            <Link href="/sitio" className="brand">
              <Mark />
              <span className="txt">
                <b>Inmaculada Concepción</b>
                <span>Ciudad Arce, La Libertad</span>
              </span>
            </Link>
            <p className="blurb">
              Una parroquia viva, una comunidad en misión. Un espacio digital para
              encontrarnos, servir y caminar juntos como familia parroquial.
            </p>
            <div className="footer-actions">
              <Link href="/sitio/radio" className="btn btn-amber">Escuchar radio</Link>
              <Link href="/sitio/contacto" className="btn btn-outline-light">Contactar</Link>
            </div>
          </div>

          <div className="footer-col">
            <h5>Vida parroquial</h5>
            <ul>
              <li><Link href="/sitio/horarios">Horarios y sacramentos</Link></li>
              <li><Link href="/sitio/sectores">Sectores y ermitas</Link></li>
              <li><Link href="/sitio/grupos">Grupos y ministerios</Link></li>
              <li><Link href="/sitio/eventos">Agenda de eventos</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h5>Comunicación</h5>
            <ul>
              <li><Link href="/sitio/radio">Radio parroquial</Link></li>
              <li><Link href="/sitio/noticias">Noticias y avisos</Link></li>
              <li><Link href="/sitio/noticias">Formación católica</Link></li>
              <li><a href="#">Transmisiones</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h5>Contacto</h5>
            <p className="muted">
              Templo parroquial<br />Ciudad Arce, La Libertad
            </p>
            <p className="muted" style={{ marginTop: 14 }}>
              Facebook · YouTube · WhatsApp<br />Canales oficiales de la parroquia
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Parroquia Inmaculada Concepción de María, Ciudad Arce.</span>
          <span>Una parroquia viva, una comunidad en misión.</span>
        </div>
      </div>
    </footer>
  );
}
