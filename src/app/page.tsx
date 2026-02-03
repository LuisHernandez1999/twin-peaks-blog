import { Header } from "../components/twin-peaks/header"
import { Hero } from "../components/twin-peaks/heros"
import { RecentPosts } from "../components/twin-peaks/recents-posts"
import { CharacterGallery } from "../components/twin-peaks/character-gallery"
import { Footer } from "../components/twin-peaks/footer"

export default function TwinPeaksBlog() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <RecentPosts />
        <CharacterGallery />
      </main>
      <Footer />
    </>
  )
}
