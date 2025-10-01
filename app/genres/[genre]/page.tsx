import styles from "@/app/components/genres.module.css"
import { genre_page_info } from "@/app/data/genres"
import Image from "next/image";

export default function AboutGenrePage() {
    // в рамках демо рассмотрена только страница в жанре "поп", в проекте использовался бы хук usePathname

    // const pathname = usePathname();
    // if (pathname === undefined || !genres_list.includes(pathname)) {
    //     return notFound()
    // }

    const genre = genre_page_info.pop;

    return (
        <main className={`${styles.about_genre} flex_column section_gap`}>
            <div className={styles.preview}>
                <div className={styles.preview_container}>
                    <Image className={styles.preview_img} src={genre.img} alt={genre.name} />
                </div>
                <div className={styles.preview_text}>
                    <span className={styles.preview_name}>{genre.name}</span>
                </div>
            </div>
            <div className={`${styles.inner} flex_column section_gap`}>
                {/* <MusicHistory history={genre.history} />
                <Albums albums={genre.albums} />
                <Hits playlist={genre.hits} />
                <EventsCarousel genre={'pop'} /> */}
            </div>
        </main>
    )
}