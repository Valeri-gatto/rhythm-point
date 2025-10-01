import styles from "@/app/components/home.module.css"
import Preview from "@/app/components/Preview"
import AboutUs from "@/app/components/AboutUs"
import GenresList from "@/app/components/GenresList"
import EventsCarousel from "@/app/components/EventsCarousel"

export default function HomePage() {
  return (
    <main className={`${styles.main} flex_column section_gap`}>
      <Preview />
      <AboutUs />
      <GenresList />
      <EventsCarousel />
    </main>
  )
}