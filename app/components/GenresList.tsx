import styles from "@/app/home.module.css"
import { genres } from "@/app/data/genres"
import Image from "next/image"
import Link from "next/link"

export default function GenresList() {
    return (
        <section className="flex-column section-inner-gap">
            <h1 className="section-header">Жанры</h1>
            <div className={styles["genres-list"]}>
                {genres.map((genre) => {
                    return <div className={styles["genre-container"]} key={genre.id}>
                        <Link className={styles["genre-link"]} href={`/genres/${genre.id}`}>
                            <p className={`${styles["genre-name"]} bold`}>{genre.name}</p>
                            <Image className={styles["genre-img"]} src={genre.img} alt={genre.id} />
                        </Link>
                    </div>
                })}
            </div>
        </section >
    )
}