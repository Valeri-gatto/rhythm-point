'use client'

import { useEffect, useState } from 'react'
import styles from "@/app/header.module.css"
import Logo from "@/public/icons/logo.svg"
import Burger from "@/public/icons/burger.svg"
import { useWindowSize } from "@/app/contexts/SizeContext"
import { NavBarProps } from "@/app/type"

export default function NavBar({ tags, locationBtn, subHeaderMenus }: NavBarProps) {
    const [showMenu, setShowMenu] = useState(false);
    const size = useWindowSize();

    function handleClick() {
        setShowMenu(!showMenu);
    }

    useEffect(() => {
        if (size === "PC") {
            setShowMenu(false);
        }
    }, [size]);

    return (
        <div className="container">
            <nav className={`${styles["header-inner"]} flex-sb`}>
                <Logo className="logo" />
                {
                    size === "PC" ?
                        <>
                            <div className="flex-sb gap-l">
                                {tags}
                            </div>
                            {locationBtn}
                        </>
                        : <div aria-label="menu" role="button" onClick={handleClick}><Burger className={styles["burger-icon"]} /></div>
                }
            </nav >
            <div className={styles["header-position"]}>
                {showMenu &&
                    <div className={`${styles["burger-menu"]} flex-sb gap-l`}>
                        {locationBtn}
                        <div className="flex-column gap-l">
                            {tags}
                        </div >
                    </div >
                }
                {subHeaderMenus}
            </div >
        </div >
    )
}