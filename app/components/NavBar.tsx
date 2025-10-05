'use client'

import { useEffect, useState } from 'react'
import styles from "@/app/header.module.css"
import Image from "next/image"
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
        <>
            <nav className={`${styles.header} flex_sb`}>
                <Logo className="logo" />
                {
                    size === "PC" ?
                        <>
                            <div className="flex_sb gap_l">
                                {tags}
                            </div>
                            {locationBtn}
                        </>
                        : <Burger className={styles.burger_icon} onClick={handleClick} />
                }
            </nav >
            <div className={styles.header_position}>
                {showMenu &&
                    <div className={`${styles.burger_menu} flex_sb gap_l`}>
                        {locationBtn}
                        <div className="flex_column gap_l">
                            {tags}
                        </div >
                    </div >
                }
                {subHeaderMenus}
            </div >
        </>
    )
}