const characters = [
  {
    id: 1,
    name: "Dale Cooper",
    role: "Agente do FBI",
    bio: "Agente especial enviado para investigar o assassinato de Laura Palmer. Conhecido por seus metodos nao convencionais.",
    image: "https://www.magazine-hd.com/apps/wp/wp-content/uploads/2017/01/Dale-Cooper-Twin-Peaks.jpg"
  },
  {
    id: 2,
    name: "Laura Palmer",
    role: "A Vitima",
    bio: "Rainha do baile, voluntaria em programas sociais. Sua morte revelou os segredos mais sombrios da cidade.",
    image: "https://www.brightwalldarkroom.com/wp-content/uploads/2017/09/laura-palmer.jpg"
  },
  {
    id: 3,
    name: "Audrey Horne",
    role: "Filha do Magnata",
    bio: "Jovem rebelde filha de Benjamin Horne. Desenvolve uma fascinacao pelo Agente Cooper.",
    image: "https://static.independent.co.uk/s3fs-public/thumbnails/image/2017/06/12/04/audrey-horne-0.jpg?width=1200&height=1200&fit=crop"
  },
  {
    id: 4,
    name: "Sheriff Truman",
    role: "Xerife Local",
    bio: "Xerife de Twin Peaks e parceiro leal do Agente Cooper na investigacao.",
    image: "https://pyxis.nymag.com/v1/imgs/bcf/191/db967d9d27147930da03a290d2a9db6424-08-harry-twin-peaks.rsquare.w330.jpg"
  },
  {
    id: 5,
    name: "Log Lady",
    role: "Mistica Local",
    bio: "Mulher enigmatica que carrega um tronco que supostamente lhe conta segredos.",
    image: "https://mulhernocinema.com/wp-content/uploads/2015/09/twinpeaks_loglady.jpg"
  },
  {
    id: 6,
    name: "BOB",
    role: "Entidade Maligna",
    bio: "Uma forca sobrenatural que habita a Black Lodge e se alimenta do sofrimento humano.",
    image: "https://images.immediate.co.uk/production/volatile/sites/3/2017/05/138362.6ecb6c5b-fcdf-4257-9101-bfe39fa3ef90.jpg?quality=90&webp=true&resize=1102,735"
  }
]

export function CharacterGallery() {
  return (
    <section className="characters" id="personagens">
      <div className="container">
        <header className="characters__header">
          <h2 className="characters__title">Galeria de Personagens</h2>
          <p className="characters__subtitle">
            Conheca os habitantes de Twin Peaks e descubra os segredos que cada um esconde.
          </p>
        </header>

        <div className="characters__grid">
          {characters.map((character) => (
            <article key={character.id} className="character-card">
              <img
                src={character.image || "/placeholder.svg"}
                alt={character.name}
                className="character-card__image"
                loading="lazy"
              />
              <div className="character-card__overlay">
                <h3 className="character-card__name">{character.name}</h3>
                <span className="character-card__role">{character.role}</span>
                <p className="character-card__bio">{character.bio}</p>
                <button className="character-card__btn">Ver perfil</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
