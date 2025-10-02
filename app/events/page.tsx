'use client'

import { useEffect, useState, useSyncExternalStore } from "react"
import Image from "next/image"
import { CityStore } from "@/app/contexts/CityContext"
import { AllRusEvents, AllRusGenres, EventInfo } from "@/app/type"
import { events_rus_type, genres_rus_list } from "@/app/data/genres"
import { events } from "@/app/data/events"
import styles from "@/app/components/events.module.css"
import angleUp from "@/public/icons/angle-up.svg"
import angleDown from "@/public/icons/angle-down.svg"
import melody from "@/public/img/test/melody.png"
import EventCard from "@/app/components/EventCard"
import Calendar from "@/app/components/Calendar"

function timeInRange(d: number, range: [Date, Date]): boolean {
    d *= 1000
    return d >= range[0].getTime() && d <= range[1].getTime();
}

export default function EventsPage() {
    const [shownEv, setShownEv] = useState(false);
    const [shownGen, setShownGen] = useState(false);
    const [cardList, setCardList] = useState<EventInfo[]>([]);
    const [selectedEvent, setSelectedEvent] = useState<AllRusEvents | undefined>(undefined);
    const [selectedGenre, setSelectedGenre] = useState<AllRusGenres | undefined>(undefined);
    const [selectedDays, setSelectedDays] = useState<[Date, Date] | undefined>(undefined);

    const selectedCity = useSyncExternalStore(CityStore.subscribe, CityStore.getSnapshot);
    const city = selectedCity.city;

    function selectDays(d: [Date, Date]) {
        if (selectedDays === undefined || selectedDays[0].getTime() !== d[0].getTime() || selectedDays[1].getTime() !== d[1].getTime()) {
            setSelectedDays(d);
        }
    }

    useEffect(() => {
        const filtered = events.filter(info => (
            (!selectedEvent || info.filter_type === selectedEvent) &&
            (!selectedGenre || info.genre_name === selectedGenre) &&
            (!selectedDays || timeInRange(info.ts, selectedDays))
        ))
        setCardList(filtered);
    }, [selectedEvent, selectedGenre, selectedDays])


    return (
        <main className={`${styles.events} flex_column section_inner_gap`}>
            <h1 className="section_header">События в городе {city}</h1>
            <Calendar setSelectedDays={selectDays} />
            <div className={styles.filters}>
                <div className={styles.filters_container} onClick={() => setShownEv(!shownEv)}>
                    <div className={`${styles.dropdown} flex_sb`}>
                        <span>{selectedEvent ?? "Все события"}</span>
                        {shownEv ? <Image src={angleUp} className="angle" alt="angle_up" /> : <Image src={angleDown} className="angle" alt="angle_down" />}
                    </div>
                    {shownEv && (<ul className={`${styles.filters_list} list flex_column flex_sb`}>
                        <li className={styles.filter_item} onClick={() => setSelectedEvent(undefined)}>Все события</li>
                        {events_rus_type.map(ev => {
                            return <li className={styles.filter_item} key={ev} onClick={() => setSelectedEvent(ev)}>{ev}</li>
                        })}
                    </ul>
                    )}
                </div>
                <div className={styles.filters_container} onClick={() => setShownGen(!shownGen)}>
                    <div className={`${styles.dropdown} flex_sb`}>
                        <span>{selectedGenre ?? "Жанры"}</span>
                        {shownGen ? <Image src={angleUp} className="angle" alt="angle_up" /> : <Image src={angleDown} className="angle" alt="angle_down" />}
                    </div>
                    {shownGen && (<ul className={`${styles.filters_list} list flex_column flex_sb`}>
                        <li className={styles.filter_item} onClick={() => setSelectedGenre(undefined)}> Все жанры</li>
                        {genres_rus_list.map(genre => {
                            return <li className={styles.filter_item} key={genre} onClick={() => setSelectedGenre(genre)}>{genre}</li>
                        })}
                    </ul>
                    )}
                </div>
            </div>
            {
                (cardList.length !== 0) ? (<section className={styles.events_grid}>
                    {cardList.map((ev, idx) => {
                        return <EventCard key={idx} info={ev} />
                    })}
                </section>) : (<section className={styles.events_no_filters}>
                    <Image className={styles.melody} src={melody} alt="melody" />
                    <p>К сожалению, мероприятий, соответствующих вашему запросу, не найдено</p>
                </section>)
            }
        </main >
    )
}