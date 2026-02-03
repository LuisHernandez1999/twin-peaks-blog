"use client"

import { useState, useEffect } from "react"

const slides = [
  {
    id: 1,
    category: "Personagem em Destaque",
    title: "Agente Dale Cooper",
    description: "Um homem de metodos pouco convencionais, apaixonado por cafe e tortas de cereja. Sua jornada em Twin Peaks mudara para sempre.",
    image: "https://rollingstone.com.br/wp-content/uploads/legacy/2014/img-1026732-twin-peaks.jpg",
    cta: "Conhecer Dale Cooper"
  },
  {
    id: 2,
    category: "O Misterio",
    title: "Quem matou Laura Palmer?",
    description: "A pergunta que iniciou tudo. Uma jovem aparentemente perfeita escondia segredos sombrios que abalaram a cidade.",
    image: "https://twinpeaksblog.com/wp-content/uploads/2025/01/TPB_Prop_LauraHomeUniversityBook_05_DonnaLauraOutsideSchool.jpg",
    cta: "Explorar o Caso"
  },
  {
    id: 3,
    category: "Lugar Misterioso",
    title: "A Black Lodge",
    description: "Um lugar entre mundos, onde o tempo nao existe e as cortinas vermelhas guardam segredos inimaginaveis.",
    image: "https://www.twinpeaksblog.com/wp-content/uploads/2019/01/27_VacantPeaks_RedRoom_2022_EmptyRoom.jpg",
    cta: "Entrar na Lodge"
  }
]

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const goToSlide = (index: number) => setCurrentSlide(index)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length)

  return (
    <section className="hero" aria-label="Destaques">
      <div className="hero__slides">
        {slides.map((slide, index) => (
          <article
            key={slide.id}
            className={`hero__slide ${index === currentSlide ? "active" : ""}`}
            aria-hidden={index !== currentSlide}
          >
            <div
              className="hero__slide-bg"
              style={{ backgroundImage: `url(${slide.image})` }}
            />
            <div className="hero__slide-content">
              <span className="hero__slide-category">{slide.category}</span>
              <h1 className="hero__slide-title">{slide.title}</h1>
              <p className="hero__slide-description">{slide.description}</p>
              <a href="#" className="hero__slide-btn">
                {slide.cta}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="hero__indicators" role="tablist" aria-label="Slides">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            className={`hero__indicator ${index === currentSlide ? "active" : ""}`}
            onClick={() => goToSlide(index)}
            aria-selected={index === currentSlide}
            aria-label={`Slide ${index + 1}: ${slide.title}`}
          />
        ))}
      </div>

      <button
        className="hero__nav-btn hero__nav-btn--prev"
        onClick={prevSlide}
        aria-label="Slide anterior"
      >
        <svg className="hero__nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      <button
        className="hero__nav-btn hero__nav-btn--next"
        onClick={nextSlide}
        aria-label="Proximo slide"
      >
        <svg className="hero__nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>
    </section>
  )
}
