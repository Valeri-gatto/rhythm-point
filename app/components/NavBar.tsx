'use client'

import { useEffect } from 'react'
import { NavBarProps } from "@/app/type"
import styles from "@/app/header.module.css"
import Logo from "@/public/icons/logo.svg"
import Burger from "@/public/icons/burger.svg"
import { useWindowSize } from "@/app/contexts/SizeContext"

export default function NavBar({ tags, locationBtn, subHeaderMenus, showBurgerMenu, setShowBurgerMenu }: NavBarProps) {
    const size = useWindowSize();

    function handleClick() {
        setShowBurgerMenu(!showBurgerMenu);
    }

    useEffect(() => {
        if (size === "PC") {
            setShowBurgerMenu(false);
        }
    }, [setShowBurgerMenu, size]);

    return (
        <div className="container">
            <nav className={`${styles["header-inner"]} flex-sb`}>
                <Logo className="logo" />
                {
                    size === "PC" ?
                        <>
                            <div className="flex-sb gap-l" onClick={() => setShowBurgerMenu(false)}>
                                {tags}
                            </div>
                            {locationBtn}
                        </>
                        : <div aria-label="menu" role="button" onClick={handleClick}><Burger className={styles["burger-icon"]} /></div>
                }
            </nav >
            <div className={styles["header-position"]}>
                {showBurgerMenu &&
                    <div className={`${styles["burger-menu"]} flex-sb gap-l`}>
                        {locationBtn}
                        <div className="flex-column gap-l" onClick={() => setShowBurgerMenu(false)}>
                            {tags}
                        </div >
                    </div >
                }
                {subHeaderMenus}
            </div >
        </div >
    )
}