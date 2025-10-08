import { GenreAlbumsProps } from "@/app/type"
import Image from "next/image"
import styles from "@/app/genres/aboutGenre.module.css"


export default function Albums({ albums }: GenreAlbumsProps) {
    return (
        <section className="flex-column section-inner_gap">
            <h1 className="section-header">Популярные альбомы</h1>
            <div className={styles.albums}>
                {albums.map((album, idx) => {
                    return <article key={idx} className={`${styles.album} flex-column`}>
                        <Image className={styles["album-img"]} src={album.cover} alt="album" />
                        <div>
                            <span className="bold">{album.song}</span> <br />
                            <span>{album.singer}</span>
                        </div>
                    </article>
                })}
            </div>
        </section>
    )
}