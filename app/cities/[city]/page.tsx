import styles from "@/app/home.module.css";
import Preview from "@/app/components/Preview";
import AboutUs from "@/app/components/AboutUs";
import GenresList from "@/app/components/GenresList";
import EventsCarousel from "@/app/components/EventsCarousel";

export default async function HomePage({ params }: PageProps<"/cities/[city]">) {
  const { city } = await params;

  return (
    <main className={`${styles.main} flex-column section-gap`}>
      <Preview />
      <AboutUs />
      <GenresList />
      <EventsCarousel city={city} />
    </main>
  );
}
