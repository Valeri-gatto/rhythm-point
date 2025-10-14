'use client'

import { useEffect, useState } from "react"
import Image from "next/image"
import { AllRusEvents, AllRusGenres, EventInfo } from "@/app/type"
import { events_rus_type, genres_rus_list } from "@/app/data/genres"
import { events } from "@/app/data/events"
import styles from "@/app/cities/[city]/events/events.module.css"
import AngleUp from "@/public/icons/angle-up.svg"
import AngleDown from "@/public/icons/angle-down.svg"
import melody from "@/public/img/test/melody.png"
import EventCard from "@/app/components/EventCard"
import Calendar from "@/app/components/Calendar"
import { getRussianCity } from "@/app/data/cities"
import { useParams } from "next/navigation"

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
    const city = useParams<{ city: string }>().city;
    const rusCity = getRussianCity(city);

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
        <main className={`${styles.events} flex-column section-inner-gap`}>
            <h1 className="section-header">События в городе {rusCity}</h1>
            <Calendar setSelectedDays={selectDays} />
            <div className={styles.filters}>
                <div className={styles["filters-container"]} onClick={() => setShownEv(!shownEv)} role="button">
                    <div className={`${styles.dropdown} flex-sb`}>
                        <span id="label-for-events">{selectedEvent ?? "Все события"}</span>
                        {shownEv ? <AngleUp className="angle" /> : <AngleDown className="angle" />}
                    </div>
                    {shownEv && (<ul className={`${styles["filters-list"]} list flex-column flex-sb`} aria-labelledby="label-for-events">
                        <li className={styles["filter-item"]} onClick={() => setSelectedEvent(undefined)}>Все события</li>
                        {events_rus_type.map(ev => {
                            return <li className={styles["filter-item"]} key={ev} onClick={() => setSelectedEvent(ev)}>{ev}</li>
                        })}
                    </ul>
                    )}
                </div>
                <div className={styles["filters-container"]} onClick={() => setShownGen(!shownGen)} role="button">
                    <div className={`${styles.dropdown} flex-sb`}>
                        <span id="label-for-genres">{selectedGenre ?? "Жанры"}</span>
                        {shownGen ? <AngleUp className="angle" /> : <AngleDown className="angle" />}
                    </div>
                    {shownGen && (<ul className={`${styles["filters-list"]} list flex-column flex-sb`} aria-labelledby="label-for-genres">
                        <li className={styles["filter-item"]} onClick={() => setSelectedGenre(undefined)}> Все жанры</li>
                        {genres_rus_list.map(genre => {
                            return <li className={styles["filter-item"]} key={genre} onClick={() => setSelectedGenre(genre)}>{genre}</li>
                        })}
                    </ul>
                    )}
                </div>
            </div>
            {
                (cardList.length !== 0) ? (<section className={styles["events-grid"]}>
                    {cardList.map((ev, idx) => {
                        return <EventCard key={idx} city={city} info={ev} />
                    })}
                </section>) : (<section className={styles["events-no-filters"]}>
                    <Image className={styles.melody} src={melody} alt="melody" />
                    <p>К сожалению, мероприятий, соответствующих вашему запросу, не найдено</p>
                </section>)
            }
        </main >
    )
}