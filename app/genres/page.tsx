import styles from "@/app/genres/genres.module.css"
import GenresList from "@/app/components/GenresList"
import GenresTest from "@/app/components/GenresTest"

export default function GenresPage() {
    return (
        <main className={`${styles.genres} flex-column section-gap`}>
            <GenresTest />
            <GenresList />
        </main>
    )
}