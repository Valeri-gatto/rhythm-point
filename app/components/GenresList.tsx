import styles from "@/app/home.module.css"
import { genres } from "@/app/data/genres"
import Image from "next/image"
import Link from "next/link"

export default function GenresList() {
    return (
        <section className="flex-column section-inner_gap">
            <h1 className="section-header">Жанры</h1>
            <div className={styles["genres-list"]}>
                {genres.map((genre) => {
                    return <div className={styles["genres-container"]} key={genre.id}>
                        <Link className={styles["genres-link"]} href={`/genres/${genre.id}`}>
                            <p className={`${styles["genres-name"]} bold`}>{genre.name}</p>
                            <Image className={styles["genres-img"]} src={genre.img} alt={genre.id} />
                        </Link>
                    </div>
                })}
            </div>
        </section >
    )
}