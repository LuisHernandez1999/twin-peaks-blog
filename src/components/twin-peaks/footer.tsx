import Link from "next/link"

const footerLinks = {
  navegacao: [
    { label: "Inicio", href: "/" },
    { label: "Personagens", href: "#personagens" },
    { label: "Episodios", href: "#episodios" },
    { label: "Teorias", href: "#teorias" }
  ],
  recursos: [
    { label: "Guia de Episodios", href: "#" },
    { label: "Timeline", href: "#" },
    { label: "Trilha Sonora", href: "#" },
    { label: "Galeria", href: "#" }
  ]
}

const socialLinks = [
  { label: "Twitter", icon: "M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" },
  { label: "Instagram", icon: "M16 4H8a4 4 0 00-4 4v8a4 4 0 004 4h8a4 4 0 004-4V8a4 4 0 00-4-4zm-4 11a3 3 0 110-6 3 3 0 010 6zm4.5-7.5a1 1 0 110-2 1 1 0 010 2z" },
  { label: "YouTube", icon: "M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.25 29 29 0 00-.46-5.33zM9.75 15.02V8.48l5.75 3.27-5.75 3.27z" }
]

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link href="/" className="footer__logo">
              <svg className="footer__logo-icon" viewBox="0 0 40 40" aria-hidden="true">
                <path d="M20 2L4 12v16l16 10 16-10V12L20 2zm0 4l12 7.5v15L20 36 8 28.5v-15L20 6z" />
                <circle cx="20" cy="20" r="6" />
              </svg>
              <span className="footer__logo-text">Twin Peaks</span>
            </Link>
            <p className="footer__description">
              Um blog dedicado aos fas da serie cult de David Lynch. Explore misterios, teorias e muito mais.
            </p>
          </div>

          <div>
            <h3 className="footer__section-title">Navegacao</h3>
            <ul className="footer__links">
              {footerLinks.navegacao.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="footer__link">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer__section-title">Recursos</h3>
            <ul className="footer__links">
              {footerLinks.recursos.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="footer__link">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer__section-title">Redes Sociais</h3>
            <div className="footer__social">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href="#"
                  className="footer__social-link"
                  aria-label={social.label}
                >
                  <svg className="footer__social-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d={social.icon} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__welcome">{'"Welcome to Twin Peaks"'}</p>
          <p className="footer__copyright">
            2026 Twin Peaks Blog. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
