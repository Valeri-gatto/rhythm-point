import Link from 'next/link'
import styles from "@/app/components/header.module.css"
import { TagsProps } from '../type'


export default function Tags({ activePath }: TagsProps) {
    return (
        <>
            <Link href='/' className={activePath === "/" ? styles.tags_active : styles.tags}>Главная</Link>
            <Link href='/genres' className={activePath === "/genres" ? styles.tags_active : styles.tags}> Жанры</Link>
            <Link href='/events' className={activePath === "/events" ? styles.tags_active : styles.tags}>События</Link>
        </>
    )
}