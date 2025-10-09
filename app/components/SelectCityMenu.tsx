'use client'

import { useState, useEffect, useRef } from 'react'
import styles from "@/app/header.module.css"
import Close from "@/public/icons/close_dark_bg.svg"
import { cities } from "@/app/contexts/CityContext"
import { SelectCityMenuProps } from "@/app/type"

function filterCities(searchText: string, listOfCities: string[]): string[] {
    if (!searchText) {
        return listOfCities;
    }
    return listOfCities.filter((city) =>
        city.toLowerCase().includes(searchText.toLowerCase()));
}

export default function SelectCityMenu({ city, setSelected, btnRef }: SelectCityMenuProps) {
    const [listOfCities, setListOfCities] = useState(cities);
    const [searchTerm, setSearchTerm] = useState('');
    const containerEl = useRef<HTMLDivElement>(null);

    function select(city: string) {
        setSelected(cities.indexOf(city));
    }

    useEffect(() => {
        const Deb = setTimeout(() => {
            const filteredCities = filterCities(searchTerm, cities);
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
                <input aria-labelledby="label-of-city" value={searchTerm} placeholder={city} className={styles["select-city-input"]} type="text" onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
            <ul className={`${styles["select-city-list"]} flex-column list`}>
                {listOfCities.map((city: string, idx: number) => {
                    return <li key={idx} className={styles["select-city-list-item"]} onClick={() => select(city)}>{city}</li>
                })
                }
            </ul>
        </div >)
}