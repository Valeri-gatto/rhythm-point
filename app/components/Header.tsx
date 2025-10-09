'use client'

import { useCookiesNext } from "cookies-next"
import { createRef, useEffect, useState } from 'react'
import { useParams, usePathname, useRouter } from 'next/navigation'
import styles from "@/app/header.module.css"
import Place from "@/public/icons/place.svg"
import NavBar from "@/app/components/NavBar"
import Tags from "@/app/components/Tags"
import ConfirmCityMenu from "@/app/components/ConfirmCityMenu"
import SelectCityMenu from "@/app/components/SelectCityMenu"
import { getRussianCity } from '../data/cities'


export default function Header() {
    const router = useRouter();
    const { hasCookie, setCookie } = useCookiesNext();
    const [shownSelectCityMenu, setShownSelectCityMenu] = useState(false);
    const [cityNeedsConfirmation, setCityNeedsConfirmation] = useState(false);
    const pathname = usePathname();
    const city = useParams<{ city: string }>().city;
    const rusCity = getRussianCity(city);

    useEffect(() => {
        setCityNeedsConfirmation(!document.cookie.includes("cityConfirmed"));
    }, [hasCookie])

    function handleUserSelection(newCity: string | null) {
        setShownSelectCityMenu(false);
        if (newCity === null) {
            return
        }
        setCookie('cityConfirmed', "1", {
            path: "/",
            maxAge: 365 * 24 * 60 * 60,
        });
        // setCookie('city', newCity);
        // setCurrentCityIdx(newCity);
        setCityNeedsConfirmation(false)
        if (city !== newCity) {
            // TODO: preserve path
            router.replace(`/${newCity}`)
        }
    }

    function changeCity() {
        setShownSelectCityMenu(true);
        setCookie('cityConfirmed', "1");
    }

    const btnEl = createRef<HTMLButtonElement>();
    const tags = <Tags city={city} activePath={pathname} />;
    const locationBtn = <div className={styles["location-btn-container"]}>
        <Place />
        <button ref={btnEl} className={`${styles["location-btn"]} bold`} onClick={() => { setShownSelectCityMenu(!shownSelectCityMenu); setCookie('cityConfirmed', "1") }}>
            {rusCity}
        </button>
    </div>;

    const subHeaderMenus = <>
        {cityNeedsConfirmation && <ConfirmCityMenu change={changeCity} confirm={() => { handleUserSelection(city) }} />}
        {shownSelectCityMenu && <SelectCityMenu setSelected={handleUserSelection} btnRef={btnEl} />}
    </>


    return <header className={styles.header}>
        <NavBar tags={tags} locationBtn={locationBtn} subHeaderMenus={subHeaderMenus} />
    </header>
}