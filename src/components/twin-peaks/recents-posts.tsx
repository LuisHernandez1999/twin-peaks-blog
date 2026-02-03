import Link from "next/link"

const posts = [
  {
    id: 1,
    title: "Os simbolos ocultos da Black Lodge explicados",
    excerpt: "Uma analise profunda sobre os significados por tras dos simbolos misteriosos que aparecem na serie.",
    category: "Teorias",
    date: "28 Jan 2026",
    image: "https://i.pinimg.com/736x/8d/8d/34/8d8d34732d034a5a12b8bd83f8fc1856.jpg"
  },
  {
    id: 2,
    title: "Dale Cooper: A jornada do heroi",
    excerpt: "Como o Agente Cooper representa o arquetipo classico do heroi na obra de David Lynch.",
    category: "Analise",
    date: "25 Jan 2026",
    image: "https://welcometotwinpeaks.com/wp-content/uploads/04-Cooper-Examines.jpg"
  },
  {
    id: 3,
    title: "A influencia de Twin Peaks no cinema moderno",
    excerpt: "Como a serie revolucionou a televisao e continua influenciando producoes ate hoje.",
    category: "Cultura",
    date: "22 Jan 2026",
    image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=600&h=400&fit=crop"
  },
  {
    id: 4,
    title: "Guia completo: todos os personagens",
    excerpt: "Conheca todos os habitantes de Twin Peaks e seus segredos mais obscuros.",
    category: "Guia",
    date: "19 Jan 2026",
    image: "https://people.com/thmb/ZxUdONs2cZbRdrjes2BAy3KMmUk=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():focal(674x9:676x11):format(webp)/Twin-Peaks-Stars-Kyle-MacLachlan-Sherilyn-Fenn-and-More-Reunite-for-Dinner-102422-2-051bbf2e951c44c080ffcb83b8b48e7d.jpg"
  }
]

export function RecentPosts() {
  return (
    <section className="posts">
      <div className="container">
        <header className="posts__header">
          <h2 className="posts__title">Posts Recentes</h2>
          <Link href="/posts" className="posts__link">
            Ver todos os posts
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </header>

        <div className="posts__grid">
          {posts.map((post) => (
            <article key={post.id} className="post-card">
              <Link href={`/posts/${post.id}`}>
                <div className="post-card__image-wrapper">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt=""
                    className="post-card__image"
                    loading="lazy"
                  />
                  <span className="post-card__category">{post.category}</span>
                </div>
                <div className="post-card__content">
                  <time className="post-card__date">{post.date}</time>
                  <h3 className="post-card__title">{post.title}</h3>
                  <p className="post-card__excerpt">{post.excerpt}</p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
