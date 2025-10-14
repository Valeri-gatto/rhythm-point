import Image from "next/image"
import styles from "@/app/genres/aboutGenre.module.css"
import { genre_page_info } from "@/app/data/genres"
import GenreHistory from "@/app/components/GenreHistory"
import Albums from "@/app/components/Albums"
import Hits from "@/app/components/Hits"
import EventsCarousel from "@/app/components/EventsCarousel"
import { cookies } from "next/headers"
import { defaultCity } from "@/app/data/cities"

export default async function AboutGenrePage() {
    // в рамках демо рассмотрена только страница в жанре "поп", в проекте использовался бы хук usePathname

    // const pathname = usePathname();
    // if (pathname === undefined || !genres_list.includes(pathname)) {
    //     return notFound()
    // }

    const genre = genre_page_info.pop;
    const city = (await cookies()).get('city')?.value || defaultCity;

    return (
        <main className={`${styles["about-genre"]} flex-column section-gap`}>
            <div className={styles.preview}>
                <div className={styles["preview-container"]}>
                    <Image className={styles["preview-img"]} src={genre.img} alt={genre.name} />
                </div>
                <div className={styles["preview-text"]}>
                    <span className={styles["preview-name"]}>{genre.name}</span>
                </div>
            </div>
            <div className={`${styles.inner} flex-column section-gap`}>
                <GenreHistory history={genre.history} />
                <Albums albums={genre.albums} />
                <Hits playlist={genre.hits} />
                <EventsCarousel genre={'pop'} city={city} />
            </div>
        </main>
    )
}