'use client'

import { setCookie } from "cookies-next"
import { createRef, useEffect, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import styles from "@/app/header.module.css"
import Place from "@/public/icons/place.svg"
import NavBar from "@/app/components/NavBar"
import Tags from "@/app/components/Tags"
import ConfirmCityMenu from "@/app/components/ConfirmCityMenu"
import SelectCityMenu from "@/app/components/SelectCityMenu"
import { getRussianCity } from '../data/cities'


export default function Header({ city: cityInit, cityConfirmed: cityConfirmedInit }: { city: string, cityConfirmed: boolean }) {
    const router = useRouter();
    const [shownSelectCityMenu, setShownSelectCityMenu] = useState(false);
    const [showBurgerMenu, setShowBurgerMenu] = useState(false);
    const [city, setCity] = useState(cityInit);
    const [cityConfirmed, setCityConfirmed] = useState(cityConfirmedInit);
    const [rusCity, setRusCity] = useState(getRussianCity(city));
    const pathname = usePathname();

    useEffect(() => {
        setRusCity(getRussianCity(city))
    }, [city])


    function handleUserSelection(newCity: string | null) {
        setShowBurgerMenu(false);
        setShownSelectCityMenu(false);
        if (newCity === null) {
            return
        }
        setCookie('cityConfirmed', "1", {
            path: "/",
            maxAge: 365 * 24 * 60 * 60,
        });
        setCookie('city', newCity, {
            path: "/",
            maxAge: 365 * 24 * 60 * 60,
        });
        setCityConfirmed(true)
        if (city !== newCity) {
            setCity(newCity)
            if (pathname.startsWith("/cities")) {
                if (pathname.match(/^\/cities\/[a-zA-Z\-]+\/events/)) {
                    router.replace(`/cities/${newCity}/events`)
                } else {
                    router.replace(`/cities/${newCity}`)
                }
            }
        }
    }

    function changeCity() {
        setShownSelectCityMenu(true);
        setCityConfirmed(true);
        setCookie('cityConfirmed', "1", {
            path: "/",
            maxAge: 365 * 24 * 60 * 60,
        });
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
        {!cityConfirmed && <ConfirmCityMenu city={city} change={changeCity} confirm={() => { handleUserSelection(city) }} />}
        {shownSelectCityMenu && <SelectCityMenu city={city} setSelected={handleUserSelection} btnRef={btnEl} />}
    </>


    return <header className={styles.header}>
        <NavBar tags={tags} locationBtn={locationBtn} subHeaderMenus={subHeaderMenus} showBurgerMenu={showBurgerMenu} setShowBurgerMenu={setShowBurgerMenu} />
    </header>
}