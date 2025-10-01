'use client'

import { useRef, useSyncExternalStore } from "react"
import styles from "@/app/components/home.module.css"
import Image from "next/image"
import slider from "@/public/icons/slider.svg"
import { EventsCarouselProps } from "@/app/type"
import { CityStore } from "@/app/contexts/CityContext"
import { events } from "@/app/data/events"
import EventCard from "@/app/components/EventCard"

export default function EventsCarousel({ genre }: EventsCarouselProps) {
    const scroll_block = useRef<HTMLDivElement>(null);
    const selectedCity = useSyncExternalStore(CityStore.subscribe, CityStore.getSnapshot);
    const city = selectedCity.city;

    const shownEvents = genre ?
        events.filter(inf => inf.genre === genre) : events;
    if (shownEvents.length === 0) {
        return <></>
    }
    function handleClick(scroll_direction: string) {
        scroll_block.current?.scroll({
            top: 0,
            left: scroll_block.current.scrollLeft + (scroll_block.current?.clientWidth / 2 + 10) * (scroll_direction === 'right' ? 1 : -1),
            behavior: 'smooth',
        })
    }

    return (
        <section className="flex_column section_inner_gap">
            <h1 className="section_header">События в городе {city}</h1>
            <div className={styles.events_container}>
                <button className={styles.button_nav_prev} onClick={() => { handleClick('left') }}>
                    <Image className={styles.slider} src={slider} alt="button_previous" />
                </button>

                <div className={styles.events} ref={scroll_block}>
                    {shownEvents.map(ev => (
                        <div key={ev.id} className={styles.event_card}>
                            <EventCard info={ev} />
                        </div>
                    ))}
                </div>

                <button className={styles.button_nav} onClick={() => { handleClick('right') }}>
                    <Image className={styles.slider} src={slider} alt="button_next" />
                </button>
            </div>
        </section >
    )
}