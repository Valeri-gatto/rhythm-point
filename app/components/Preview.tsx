import styles from "@/app/home.module.css"
import Image from "next/image"
import img1 from "@/public/img/preview/prev_img1.png"
import img2 from "@/public/img/preview/prev_img2.png"
import img3 from "@/public/img/preview/prev_img3.png"

export default function Preview() {
    return (
        <section className={styles.preview}>
            <span className={styles["preview-text-1"]}>УЗНАЙ</span>
            <Image className={styles["preview-img-2"]} src={img2} alt="party" />
            <Image className={styles["preview-img-1"]} src={img1} alt="guitar_player" />
            <span className={styles["preview-text-2"]}>БОЛЬШЕ</span>
            <span className={styles["preview-text-3"]}>О&nbsp;МУЗЫКЕ</span>
            <Image className={styles["preview-img-3"]} src={img3} alt="singer" />
        </section>
    )
}