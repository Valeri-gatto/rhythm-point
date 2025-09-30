'use client'

import styles from "@/app/components/header.module.css"
import logo from "@/public/icons/logo.svg"
import burger from "@/public/icons/burger.svg"
import { useEffect, useState } from 'react'
import { useWindowSize } from '../contexts/SizeContext';
import Image from "next/image";
import { NavBarProps } from "../type";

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
            <header className={`${styles.header} flex_sb`}>
                <Image src={logo} className="logo" alt="logo" />
                {
                    size === "PC" ?
                        <>
                            <div className="flex_sb gap-l">
                                {tags}
                            </div>
                            {locationBtn}
                        </>
                        : <Image src={burger} className={styles.burger_icon} onClick={handleClick} alt="burger_icon" />
                }
            </header >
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