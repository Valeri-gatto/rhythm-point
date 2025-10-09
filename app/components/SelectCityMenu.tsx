'use client'

import { useState, useEffect, useRef } from 'react'
import styles from "@/app/header.module.css"
import Close from "@/public/icons/close_dark_bg.svg"
import { SelectCityMenuProps } from "@/app/type"
import { useParams } from 'next/navigation'
import { cities, getRussianCity, sortedCities } from '../data/cities'

function filterCities(searchText: string): string[] {
    if (!searchText) {
        return sortedCities;
    }
    return sortedCities.filter((city) =>
        cities[city].rus.toLowerCase().includes(searchText.toLowerCase()));
}

export default function SelectCityMenu({ setSelected, btnRef }: SelectCityMenuProps) {
    const city = useParams<{ city: string }>().city;
    const rusCity = getRussianCity(city);
    const [listOfCities, setListOfCities] = useState(sortedCities);
    const [searchTerm, setSearchTerm] = useState('');
    const containerEl = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const Deb = setTimeout(() => {
            const filteredCities = filterCities(searchTerm);
            setListOfCities(filteredCities);
        }, 100);

        return () => clearTimeout(Deb);
    }, [searchTerm]);

    useEffect(() => {
        function handleClick(e: MouseEvent) {
            if (containerEl.current === null) {
                return
            }
            if (btnRef.current !== null && btnRef.current.contains(e.target as Node)) {
                return
            }
            if (!containerEl.current.contains(e.target as Node)) {
                setSelected(null)
            }
        }
        document.addEventListener("mousedown", handleClick);
        return () => {
            document.removeEventListener("mousedown", handleClick);
        };
    }, [btnRef, containerEl, setSelected]);


    return (
        <div className={`${styles["select-city"]} flex-column`} ref={containerEl} >
            <div className={`${styles["select-city-container"]} flex-column`}>
                <div className="flex-sb bold" id="label-for-city">
                    <span>Выберите город</span>
                    <div className={styles["icon-close"]} onClick={() => setSelected(null)} role="button">
                        <Close />
                    </div>
                </div>
                <input aria-labelledby="label-of-city" value={searchTerm} placeholder={rusCity} className={styles["select-city-input"]} type="text" onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
            <ul className={`${styles["select-city-list"]} flex-column list`}>
                {listOfCities.map((city: string) => {
                    return <li key={city} className={styles["select-city-list-item"]} onClick={() => setSelected(city)}>{cities[city].rus}</li>
                })
                }
            </ul>
        </div >)
}