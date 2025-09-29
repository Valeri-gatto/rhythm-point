'use client'

import { useRef, useState, useSyncExternalStore } from 'react'
import TopHeader from './TopHeader';
import Tags from './Tags';
import SelectCityMenu from './SelectCityMenu';
import ConfirmCityMenu from './ConfirmCityMenu';
import { CityStore, confirmationNotNeeded, setCurrentCityIdx } from "@/app/contexts/CityContext";



export default function Header() {
    const selectedCity = useSyncExternalStore(CityStore.subscribe, CityStore.getSnapshot);
    const [shownSelectCityMenu, setShownSelectCityMenu] = useState(false);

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
    const btnEl = useRef<HTMLButtonElement>(null);
    const tags = <Tags />;
    const locationBtn = <button ref={btnEl} className="header__location_btn bold" onClick={() => { setShownSelectCityMenu(!shownSelectCityMenu); confirmationNotNeeded(); }}>{selectedCity.city}</button>;

    const subHeaderMenus = <>
        {selectedCity.needsConfirmation && <ConfirmCityMenu city={selectedCity.city} change={changeCity} confirm={() => { handleUserSelection(selectedCity.cityIdx) }} />}
        {shownSelectCityMenu && <SelectCityMenu city={selectedCity.city} setSelected={handleUserSelection} btnRef={btnEl} />}
    </>


    return <TopHeader tags={tags} locationBtn={locationBtn} subHeaderMenus={subHeaderMenus} />
}
