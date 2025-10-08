'use client'

import { useState } from 'react'
import Link from 'next/link'
import styles from "@/app/footer.module.css"
import Logo from "@/public/icons/logo.svg"
import Vk from "@/public/icons/social/vk.svg"
import Youtube from "@/public/icons/social/youtube.svg"
import Instagram from "@/public/icons/social/instagram.svg"
import Telegram from "@/public/icons/social/telegram.svg"
import Phone from "@/public/icons/contacts/phone.svg"
import Mail from "@/public/icons/contacts/mail.svg"
import Navigation from "@/public/icons/contacts/navigation.svg"
import { useWindowSize } from "@/app/contexts/SizeContext"
import { FooterStructure } from "@/app/type"



export default function Footer() {
    const [shownFooter, setShownFooter] = useState(0);
    const size = useWindowSize();

    function handleFooterClick(idx: number) {
        setShownFooter(idx);
    }

    const footer_info: FooterStructure[] = [
        {
            name: 'Жанры',
            value: <ul className={`list flex-column ${styles.list}`}>
                <Link href='/genres/pop'>Поп</Link>
                <Link href='/genres/rock'>Рок</Link>
                <Link href='/genres/classical'>Классика</Link>
                <Link href='/genres/hiphop'>Хип-хоп</Link>
                <Link href='/genres/jazz'>Джаз</Link>
                <Link href='/genres/folk'>Фолк</Link>
            </ul>
        },
        {
            name: 'Билеты',
            value: <ul className={`list flex-column ${styles.list}`}>
                <li><a>Акции и скидки</a></li>
                <li><a>Условия возврата</a></li>
            </ul>
        },
        {
            name: 'Поддержка',
            value: <ul className={`list flex-column ${styles.list}`}>
                <li><a>Техническая поддержка</a></li>
                <li><a>Политика конфиденциальности</a></li>
                <li><a>Пользовательское соглашение</a></li>
            </ul>
        },
        {
            name: 'Контакты',
            value: <ul className={`list flex-column gap-l ${styles.list}`}>
                <li className={styles.contacts}>
                    <Phone />
                    <span>+7 495 123-45-67</span>
                </li>
                <li className={styles.contacts}>
                    <Mail />
                    <span>tochkaritma@yandex.ru</span>
                </li>
                <li className={styles.contacts}>
                    <Navigation />
                    <span>ул. Музыкальная, д. 123, <br />
                        офис 100, г. Москва, Россия</span>
                </li>
            </ul>
        }
    ]

    return (
        <footer className={styles.footer}>
            <div className={`${styles["footer-inner"]} container`}>
                <div className="flex-column gap-l">
                    <Logo className="logo" />
                    <div className="flex flex-column">
                        <p className="bold">Следи за нами</p>
                        <div className={`${styles["social-media"]} flex`}>
                            <Vk />
                            <Instagram />
                            <Youtube />
                            <Telegram />
                        </div>
                    </div>
                    <p className={styles.copyright}>
                        &copy;2025 Точка ритма <br />
                        Все права защищены
                    </p>
                </div>

                {size === "PC" ?
                    <div className={styles["inner-structure"]}>
                        {footer_info.map(column =>
                            <div className="flex-column gap-s" key={column.name}>
                                <h3 className="bold">{column.name}</h3>
                                {column.value}
                            </div>
                        )}
                    </div>
                    :
                    <div className={styles["inner-aside-structure"]}>
                        <div>
                            <ul className={`list flex-column ${styles.list}`}>
                                {footer_info.map((column, idx) =>
                                    <li key={column.name}>
                                        <a className={idx === shownFooter ? "link link-active" : "link"} onClick={() => handleFooterClick(idx)}>{column.name}</a>
                                    </li>
                                )}
                            </ul>
                        </div>
                        <div>{footer_info[shownFooter].value}</div>
                    </div>
                }
            </div>
        </footer >
    )
}