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
        <section className="flex flex-column" aria-labelledby="genre-history">
            <div className={`${styles.years} flex-sb`}>
                {history.map((block, idx) => {
                    return <span key={idx} role="button"
                        className={year === idx ? styles["year-active"] : styles.year}
                        onClick={() => { handleYear(idx) }}>
                        {block.year}
                    </span>
                })}
            </div>
            <div className={`${styles["content-container"]} flex flex-sb`}>
                <div className={`${styles.content} flex-column`}>
                    <h3 className={`${styles["content-title"]} bold`}>{history[year].header}</h3>
                    <p>{history[year].text}</p>
                </div>
                <div className={`${styles["image-container"]} flex`}>
                    <Image className={styles.image} src={history[year].img1} alt="singer" />
                    <Image className={styles.image} src={history[year].img2} alt="singer" />
                </div>
            </div>
        </section >
    )
}