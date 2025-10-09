'use client'

import { useRef, useSyncExternalStore } from "react"
import styles from "@/app/home.module.css"
import Slider from "@/public/icons/slider.svg"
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
        <section className="flex-column section-inner-gap">
            <h1 className="section-header">События в городе {city}</h1>
            <div className={styles["events-container"]}>
                <button className="button-nav-prev" onClick={() => { handleClick('left') }}>
                    <Slider className="slider" />
                </button>
                <div className={styles.events} ref={scroll_block}>
                    {shownEvents.map(ev => (
                        <div key={ev.id} className={styles["event-card"]}>
                            <EventCard info={ev} />
                        </div>
                    ))}
                </div>
                <button className="button-nav" onClick={() => { handleClick('right') }}>
                    <Slider className="slider" />
                </button>
            </div>
        </section >
    )
}