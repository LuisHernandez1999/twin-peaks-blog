"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

const navLinks = [
  { label: "Inicio", href: "/" },
  { label: "Personagens", href: "#personagens" },
  { label: "Episodios", href: "#episodios" },
  { label: "Teorias", href: "#teorias" },
  { label: "Sobre", href: "#sobre" },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className={`header ${isScrolled ? "scrolled" : ""}`}>
      <div className="header__inner">
        <Link href="/" className="header__logo">
          <svg className="header__logo-icon" viewBox="0 0 40 40" aria-hidden="true">
            <path d="M20 2L4 12v16l16 10 16-10V12L20 2zm0 4l12 7.5v15L20 36 8 28.5v-15L20 6z" />
            <circle cx="20" cy="20" r="6" />
          </svg>
          <span className="header__logo-text">Twin Peaks</span>
        </Link>

        <nav className="header__nav" aria-label="Navegacao principal">
          <ul className="header__nav-list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="header__nav-link">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="header__tagline">{'"The owls are not what they seem"'}</p>

        <button
          className="header__menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-expanded={isMenuOpen}
          aria-label="Abrir menu"
        >
          <svg className="header__menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {isMenuOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18" />
            )}
          </svg>
        </button>
      </div>

      {isMenuOpen && (
        <nav style={{
          background: "var(--tp-darker)",
          padding: "24px",
          borderTop: "1px solid rgba(232, 220, 200, 0.1)"
        }}>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "16px" }}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  style={{ color: "var(--tp-cream)", fontSize: "1.125rem" }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p style={{
            fontFamily: "var(--font-serif)",
            fontStyle: "italic",
            color: "var(--tp-gold)",
            marginTop: "16px",
            paddingTop: "16px",
            borderTop: "1px solid rgba(232, 220, 200, 0.1)"
          }}>
            {'"The owls are not what they seem"'}
          </p>
        </nav>
      )}
    </header>
  )
}
