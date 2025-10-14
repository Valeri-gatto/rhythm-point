'use client'

import { notFound, usePathname } from "next/navigation"
import Image from "next/image"
import styles from "@/app/cities/[city]/events/aboutEvent.module.css"
import { events } from "@/app/data/events"
import { MapProvider } from "@/providers/map-provider"
import { PurchaseProvider } from "@/providers/purchase-provider"
import Purchase from "@/app/components/Purchase"

export default function AboutEventPage() {
    const pathname = usePathname();
    const info = events.filter(ev => pathname.toLowerCase().includes(ev.id))[0];
    if (!info) {
        notFound()
    }
    const date = new Date(info.ts * 1000);
    const day = date.toLocaleString("ru-RU", { month: "long", day: "numeric" });
    const time = date.toLocaleString("ru-RU", { hour: "2-digit", minute: "2-digit" });

    return (
        <main className="flex-column section-gap">
            <section className={styles.header}>
                <Image className={styles["header-back-img"]} src={info.back_img} alt={info.name} />
                <div className={`${styles["header-info"]} flex-column flex-sb`} >
                    <div className={styles["header-info-container"]}>
                        <ul className={styles["header-details"]}>
                            <li>{info.genre_name}</li>
                            <li>{info.type}</li>
                            <li>{info.age}+</li>
                        </ul>
                        <span className={`${styles.title} bold`}>{info.name}</span>
                    </div>
                    <div>
                        <p>{day}, {time}</p>
                        <p>{info.location}</p>
                    </div>
                </ div>
            </section>
            <div className={`${styles["about-event-inner"]} flex-column section-gap`}>
                <section className="flex-column section-inner-gap">
                    <h1 className="section-header">О концерте</h1>
                    <p>В новом шоу «Навсегда» {info.name} представит новую временную историю своей жизни, с самыми яркими её моментами, запечатлёнными в невероятных инсталляциях, с космическим светом и масштабным живым звуком. Это будет показано через череду песен, отражающих разные периоды её творчества. В шоу войдут как песни из нового, долгожданного альбома, так и уже полюбившиеся слушателям хиты в новом звучании. На два часа зритель попадёт под купол не только музыки и жизни, а также проникнет в закулисье артиста! Каждый сможет почувствовать себя частью этого грандиозного шоу</p>
                </section>
                <PurchaseProvider eventName={info}>
                    <Purchase />
                </PurchaseProvider>
                <section className="flex-column section-inner-gap">
                    <h1 className="section-header">Адрес</h1>
                    <MapProvider lat={info.coordinates.lat} lng={info.coordinates.lng} loc={info.location}>
                        <div>
                            <p>{info.location}</p>
                            <p>ул. Карла Маркса, 116</p>
                            <p>+7 (473) 252–26–34</p>
                        </div>
                    </MapProvider>
                </section >
            </div>
        </main >
    )
}