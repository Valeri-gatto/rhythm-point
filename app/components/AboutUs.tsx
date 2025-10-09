import styles from "@/app/home.module.css"

export default function AboutUs() {
    return (
        <section className="flex-column section-inner-gap">
            <h1 className="section-header">О нас</h1>
            <div className={`${styles.info} flex`}>
                <div className={styles["info-container"]}>
                    <h3 className={`${styles["info-title"]} bold`}>Кто мы?</h3>
                    <p>Мы — команда страстных меломанов и профессионалов индустрии, которые хотят поделиться своей любовью к музыке с тобой. Наша цель — создать платформу, где каждый найдёт что‑то по душе, будь то фанат поп-музыки, любитель джаза или ценитель классики</p>
                </div>
                <div className={styles["info-container"]}>
                    <h3 className={`${styles["info-title"]} bold`}>Наша миссия</h3>
                    <p>Мы стремимся объединить людей через музыку, предоставляя информацию о жанрах, исполнителях и событиях, а также обеспечивая простой способ покупки билетов на концерты и фестивали</p>
                </div>
            </div>
        </section >
    )
}