'use client'

import { notFound, usePathname } from "next/navigation"
import styles from "@/app/components/events.module.css"
import { events } from "@/app/data/events"
import { MapProvider } from "@/providers/map-provider"
import Image from "next/image"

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
        <main className={`${styles.about_event} flex_column section_gap`}>
            <section className={styles.header}>
                <Image className={styles.back_img} src={info.back_img} alt={info.name} />
                <div className={`${styles.header_info, styles.card_info} flex_column flex_sb`} >
                    <div>
                        <ul className={styles.header_details}>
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
            <div className={`${styles.about_event_inner} flex_column section_gap`}>
                <section className="flex_column section_inner_gap">
                    <h1 className="section_header">О концерте</h1>
                    <p>В новом шоу «Навсегда» {info.name} представит новую временную историю своей жизни, с самыми яркими её моментами, запечатлёнными в невероятных инсталляциях, с космическим светом и масштабным живым звуком. Это будет показано через череду песен, отражающих разные периоды её творчества. В шоу войдут как песни из нового, долгожданного альбома, так и уже полюбившиеся слушателям хиты в новом звучании. На два часа зритель попадёт под купол не только музыки и жизни, а также проникнет в закулисье артиста! Каждый сможет почувствовать себя частью этого грандиозного шоу</p>
                </section>
                {/* <PurchaseProvider eventName={info}>
                    <Purchase />
                </PurchaseProvider> */}
                <section className="flex_column section_inner_gap">
                    <h1 className="section_header">Адрес</h1>
                    <div className="flex_column gap_s">
                        <MapProvider lat={info.coordinates.lat} lng={info.coordinates.lng}>
                            <div>
                                <p>{info.location}</p>
                                <p>ул. Карла Маркса, 116</p>
                                <p>+7 (473) 252–26–34</p>
                            </div>
                        </MapProvider>
                    </div>
                </section >
            </div>
        </main >
    )
}