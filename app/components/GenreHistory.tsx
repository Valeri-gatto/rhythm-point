'use client'

import { useState } from 'react'
import Image from 'next/image'
import styles from "@/app/genres/aboutGenre.module.css"
import { GenreHistoryProps } from "@/app/type"

export default function GenreHistory({ history }: GenreHistoryProps) {
    const [year, setYear] = useState(0);

    function handleYear(idx: number) {
        setYear(idx);
    }

    return (
        <section className="flex flex_column" aria-labelledby="genre-history">
            <div className={`${styles.years} flex_sb`}>
                {history.map((block, idx) => {
                    return <span key={idx} role="button"
                        className={year === idx ? styles.year_active : styles.year}
                        onClick={() => { handleYear(idx) }}>
                        {block.year}
                    </span>
                })}
            </div>
            <div className={`${styles.content_container} flex flex_sb`}>
                <div className={`${styles.content} flex_column`}>
                    <h3 className={`${styles.content_title} bold`}>{history[year].header}</h3>
                    <p>{history[year].text}</p>
                </div>
                <div className={`${styles.image_container} flex`}>
                    <Image className={styles.image} src={history[year].img1} alt="singer" />
                    <Image className={styles.image} src={history[year].img2} alt="singer" />
                </div>
            </div>
        </section >
    )
}