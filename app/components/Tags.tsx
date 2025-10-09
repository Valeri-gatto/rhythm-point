import Link from 'next/link'
import styles from "@/app/header.module.css"
import { TagsProps } from '../type'


export default function Tags({ activePath, city }: TagsProps) {

    return (
        <>
            <Link href={`/${city}`} className={activePath === "/" ? styles["tags-active"] : styles.tags}>Главная</Link>
            <Link href='/genres' className={activePath.toLowerCase().includes("/genres") ? styles["tags-active"] : styles.tags}> Жанры</Link>
            <Link href={`/${city}/events`} className={activePath.toLowerCase().includes("/events") ? styles["tags-active"] : styles.tags}>События</Link>
        </>
    )
}