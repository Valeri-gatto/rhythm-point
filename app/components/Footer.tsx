'use client'

import { useState } from 'react'
import styles from "@/app/components/footer.module.css"
import logo from "@/public/icons/logo.svg"
import vk from "@/public/icons/social/vk.svg"
import youtube from "@/public/icons/social/youtube.svg"
import instagram from "@/public/icons/social/instagram.svg"
import telegram from "@/public/icons/social/telegram.svg"
import phone from "@/public/icons/contacts/phone.svg"
import mail from "@/public/icons/contacts/mail.svg"
import navigation from "@/public/icons/contacts/navigation.svg"
import { useWindowSize } from "@/app/contexts/SizeContext"
import { FooterStructure } from '../type'
import Link from 'next/link'
import Image from 'next/image'


export default function Footer() {
    const [shownFooter, setShownFooter] = useState(0);
    const size = useWindowSize();

    function handleFooterClick(idx: number) {
        setShownFooter(idx);
    }

    const footer_info: FooterStructure[] = [
        {
            name: 'Жанры',
            value: <ul className={`list flex_column ${styles.list}`}>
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
            value: <ul className={`list flex_column ${styles.list}`}>
                <li><a>Акции и скидки</a></li>
                <li><a>Условия возврата</a></li>
            </ul>
        },
        {
            name: 'Поддержка',
            value: <ul className={`list flex_column ${styles.list}`}>
                <li><a>Техническая поддержка</a></li>
                <li><a>Политика конфиденциальности</a></li>
                <li><a>Пользовательское соглашение</a></li>
            </ul>
        },
        {
            name: 'Контакты',
            value: <ul className={`list flex_column gap_l ${styles.list}`}>
                <li className={styles.contacts}>
                    <Image src={phone} alt="phone_icon" />
                    <span>+7 495 123-45-67</span>
                </li>
                <li className={styles.contacts}>
                    <Image src={mail} alt="mail_icon" />
                    <span>tochkaritma@yandex.ru</span>
                </li>
                <li className={styles.contacts}>
                    <Image src={navigation} alt="navigation_icon" />
                    <span>ул. Музыкальная, д. 123, <br />
                        офис 100, г. Москва, Россия</span>
                </li>
            </ul>
        }
    ]

    return (
        <footer className={styles.footer}>
            <div className="flex_column gap_l">
                <Image src={logo} className="logo" alt="logo" />
                <div className="flex flex_column">
                    <p className="bold">Следи за нами</p>
                    <div className={`${styles.social_media} flex`}>
                        <Image src={vk} alt="vk_icon" />
                        <Image src={instagram} alt="instagram_icon" />
                        <Image src={youtube} alt="youtube_icon" />
                        <Image src={telegram} alt="telegram_icon" />
                    </div>
                </div>
                <p className={styles.copyright}>
                    &copy;2025 Точка ритма <br />
                    Все права защищены
                </p>
            </div>

            {size === "PC" ?
                <div className={styles.inner_structure}>
                    {footer_info.map(column =>
                        <div className="flex_column gap_s" key={column.name}>
                            <h3 className="bold">{column.name}</h3>
                            {column.value}
                        </div>
                    )}
                </div>
                :
                <div className={styles.inner_aside_structure}>
                    <div>
                        <ul className={`list flex_column ${styles.list}`}>
                            {footer_info.map((column, idx) =>
                                <li key={column.name}>
                                    <a className={idx === shownFooter ? "link link_active" : "link"} onClick={() => handleFooterClick(idx)}>{column.name}</a>
                                </li>
                            )}
                        </ul>
                    </div>
                    <div>{footer_info[shownFooter].value}</div>
                </div>
            }
        </footer >
    )
}