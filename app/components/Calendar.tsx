'use client'

import { useEffect, useRef, useState } from "react"
import { CalendarProps } from "@/app/type"
import styles from "@/app/cities/[city]/events/events.module.css"
import Slider from "../../public/icons/slider.svg"

function generateCalendar(days = 31): Date[] {
    const calendar: Date[] = [];
    let d = new Date();
    d.setHours(0, 0, 0, 0);
    for (let i = 0; i < days; i++) {
        calendar.push(d);
        d = new Date(d.getTime() + 36 * 60 * 60 * 1000);
        d.setHours(0, 0, 0, 0);
    }
    return calendar;
}

function monthName(month: number) {
    const d = new Date();
    d.setMonth(month, 1);
    return d.toLocaleString("RU-ru", { month: "long" });
}

export default function Calendar({ setSelectedDays }: CalendarProps) {
    const calendar = generateCalendar();
    const [startIdx, setStartIdx] = useState<number | undefined>(undefined);
    const [endIdx, setEndIdx] = useState<number | undefined>(undefined);
    const [curMonth, setCurMonth] = useState(new Date().getMonth());

    const scroll_block = useRef<HTMLDivElement>(null);
    function handleClick(scroll_direction: string) {
        scroll_block.current?.scroll({
            top: 0,
            left: scroll_block.current.scrollLeft + scroll_block.current?.clientWidth * (scroll_direction === 'right' ? 1 : -1),
            behavior: 'smooth',
        })
    }

    function scrollCalendar(e: React.UIEvent<HTMLDivElement, UIEvent>) {
        const scroll_block = e.currentTarget;
        const parentLeft = scroll_block.getBoundingClientRect().left;
        let idx = 0;
        for (const child of scroll_block.children) {
            const rect = child.getBoundingClientRect();
            if (rect.left + rect.width / 2 > parentLeft) {
                break;
            }
            idx++;
        }
        setCurMonth(calendar[idx].getMonth());
    }

    function getOuterClass(idx: number) {
        if (startIdx === undefined || endIdx === undefined || idx < startIdx || idx > endIdx || (startIdx === endIdx)) {
            return styles["outer-date"]
        }
        if (idx === startIdx) {
            return styles["outer-date-start"]
        } else if (idx === endIdx) {
            return styles["outer-date-end"]
        } else {
            return styles["outer-bg"]
        }
    }

    function getInnerClass(idx: number) {
        if (idx === startIdx || idx === endIdx) {
            return `${styles["date-selected"]} flex-column`;
        } else {
            return `${styles.date} flex-column`;
        }
    }

    function selectDay(idx: number) {
        if (startIdx === undefined || endIdx === undefined || (idx > startIdx && idx < endIdx)) {
            setStartIdx(idx);
            setEndIdx(idx);
            return
        }
        if (idx === startIdx || idx === endIdx) {
            setStartIdx(undefined);
            setEndIdx(undefined);
            return
        }
        setStartIdx(Math.min(idx, startIdx));
        setEndIdx(Math.max(idx, endIdx));
    }

    useEffect(() => {
        setSelectedDays([calendar[startIdx ?? 0], calendar[endIdx ?? calendar.length - 1]]);
    }, [startIdx, endIdx, calendar, setSelectedDays])



    return (<section aria-labelledby="filtered-by-date">
        <span className={`${styles.month} bold`}>{monthName(curMonth)}</span>
        <div className={styles["calendar-container"]}>
            <button className="button-nav-prev" onClick={() => { handleClick('left') }}>
                <Slider className={styles.slider} />
            </button>
            <div className={styles["calendar-inner"]} ref={scroll_block} onScroll={scrollCalendar}>
                {calendar.map((date, idx) => {
                    return <div role="button" key={idx} className={getOuterClass(idx)} onClick={() => selectDay(idx)}>
                        <div className={getInnerClass(idx)}>
                            <span className={`${styles.day} bold`}>{date.getDate()}</span>
                            <span className={(date.getDay() === 6) || (date.getDay() === 0) ? styles.weekend : styles.week}>
                                {date.toLocaleString("RU-ru", { weekday: "short" })}
                            </span>
                        </div>
                    </div>
                })}
            </div>
            <button className="button-nav" onClick={() => { handleClick('right') }}>
                <Slider className={styles.slider} />
            </button>
        </div>
    </section>)
}