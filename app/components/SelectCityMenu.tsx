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
        <div className={`${styles.choose_city} flex_column`} ref={containerEl} >
            <div className={`${styles.choose_city_container} flex_column`}>
                <div className="flex_sb bold" aria-labelledby="label-for-city">
                    <span>Выберите город</span>
                    <div className={styles.icon_close} onClick={() => setSelected(null)} role="button">
                        <Close />
                    </div>
                </div>
                <input id="label-of-city" value={searchTerm} placeholder={city} className={styles.choose_city_input} type="text" onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
            <ul className={`${styles.choose_city_list} flex_column list`}>
                {listOfCities.map((city: string, idx: number) => {
                    return <li key={idx} className={styles.chose_city_list_item} onClick={() => select(city)}>{city}</li>
                })
                }
            </ul>
        </div >)
}