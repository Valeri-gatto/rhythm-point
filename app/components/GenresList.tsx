import styles from "@/app/components/home.module.css"
import { genres } from "@/app/data/genres"
import Image from "next/image"
import Link from "next/link"

export default function GenresList() {
    return (
        <section className="flex_column section_inner_gap">
            <h1 className="section_header">Жанры</h1>
            <div className={styles.genres_list}>
                {genres.map((genre) => {
                    return <div className={styles.genre_container} key={genre.id}>
                        <Link className={styles.genre_link} href={`/genres/${genre.id}`}>
                            <p className={`${styles.genre_name} bold`}>{genre.name}</p>
                            <Image className={styles.genre_img} src={genre.img} alt={genre.id} />
                        </Link>
                    </div>
                })}
            </div>
        </section >
    )
}