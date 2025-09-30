'use client'

import { createRef, useState, useSyncExternalStore } from 'react'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import styles from "@/app/components/header.module.css"
import place from "@/public/icons/place.svg"
import { CityStore, confirmationNotNeeded, setCurrentCityIdx } from "@/app/contexts/CityContext"
import NavBar from "@/app/components/NavBar"
import Tags from "@/app/components/Tags"
import ConfirmCityMenu from "@/app/components/ConfirmCityMenu"
import SelectCityMenu from "@/app/components/SelectCityMenu"


export default function Header() {
    const selectedCity = useSyncExternalStore(CityStore.subscribe, CityStore.getSnapshot);
    const [shownSelectCityMenu, setShownSelectCityMenu] = useState(false);
    const pathname = usePathname();

    function handleUserSelection(index: number | null) {
        setShownSelectCityMenu(false);
        if (index === null) {
            return
        }
        setCurrentCityIdx(index);
    }

    function changeCity() {
        setShownSelectCityMenu(true);
        confirmationNotNeeded();
    }
    const btnEl = createRef<HTMLButtonElement>();
    const tags = <Tags activePath={pathname} />;
    const locationBtn = <div className={styles.location_btn_container}>
        <Image src={place} alt="location_img" />
        <button ref={btnEl} className={`${styles.location_btn} bold`} onClick={() => { setShownSelectCityMenu(!shownSelectCityMenu); confirmationNotNeeded(); }}>{selectedCity.city}</button>
    </div>;

    const subHeaderMenus = <>
        {selectedCity.needsConfirmation && <ConfirmCityMenu city={selectedCity.city} change={changeCity} confirm={() => { handleUserSelection(selectedCity.cityIdx) }} />}
        {shownSelectCityMenu && <SelectCityMenu city={selectedCity.city} setSelected={handleUserSelection} btnRef={btnEl} />}
    </>


    return (<header>
        <NavBar tags={tags} locationBtn={locationBtn} subHeaderMenus={subHeaderMenus} />
    </header>)
}