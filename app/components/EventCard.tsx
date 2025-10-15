'use client'

import Link from "next/link"
import Image from "next/image"
import { EventCardProps } from "@/app/type"
import styles from "@/app/cities/[city]/events/events.module.css"
import Button from "@/app/components/Button"

export default function EventCard({ info, city }: EventCardProps) {
    const date = new Date(info.ts * 1000);
    const day = date.toLocaleString("ru-RU", { month: "long", day: "numeric" });
    const time = date.toLocaleString("ru-RU", { hour: "2-digit", minute: "2-digit" });

    return (
        <article className={styles.card}>
            <Link className={styles["card-link"]} href={`/cities/${city}/events/${info.id}`}>
                <Image className={styles["back-img"]} src={info.back_img} alt={info.name} />
                <div className={`${styles["card-info"]} flex-column flex-sb`}>
                    <div>
                        <ul className={styles["card-info-details"]}>
                            <li>{info.genre_name}</li>
                            <li>{info.type}</li>
                            <li>{info.age}+</li>
                        </ul>
                        <span className={`${styles["card-info-name"]} bold`}>{info.name}</span>
                    </div>
                    <div>
                        <div>
                            <p>{day}, {time}</p>
                            <p>{info.location}</p>
                        </div>
                        <div className={styles["card-info-price"]}>
                            <Button text={`От ${info.price} ₽`} active={true} onClick={() => { }} />
                        </div>
                    </div>
                </ div>
            </Link>
        </article >
    )
}