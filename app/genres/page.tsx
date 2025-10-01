import styles from "@/app/components/genres.module.css"
import GenresList from "@/app/components/GenresList"
import GenresTest from "@/app/components/GenresTest"

export default function GenresPage() {
    return (
        <main className={`${styles.genres} flex_column section_gap`}>
            <GenresTest />
            <GenresList />
        </main>
    )
}