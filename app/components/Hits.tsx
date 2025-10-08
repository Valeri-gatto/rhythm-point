'use client'

import Image from "next/image"
import styles from "@/app/genres/aboutGenre.module.css"
import { GenreHitsProps } from "@/app/type"
import { useWindowSize } from "@/app/contexts/SizeContext"

export default function Hits({ playlist }: GenreHitsProps) {
    const size = useWindowSize();

    function madeCard() {
        const list = playlist.map((info) => {
            return <div key={info.name} className={`${styles.card} flex-sb`}>
                <div className={styles["card-info"]}>
                    <Image className={styles["card-img"]} src={info.album} alt="cover" />
                    <span className={`${styles["card-title"]} bold`}>{info.name}</span>
                    <span className={styles["card-artist"]}>{info.author}</span>
                </div>
                <span>{info.time}</span>
            </div >
        });
        let l, r;
        if (list.length <= 5 || size !== "PC") {
            l = list;
        } else {
            l = list.slice(0, Math.ceil(list.length / 2))
            r = list.slice(l.length)
        }

        return <>
            <div className={styles.playlist}>{l}</div>
            {r && <div className={styles.playlist}>{r}</div>}
        </>
    }

    return (
        <section className="flex-column section-inner_gap">
            <h1 className="section-header">Хиты месяца</h1>
            <div className="flex">
                {madeCard()}
            </div>
        </section>
    )
}