import Image from "next/image"
import styles from "@/app/components/events.module.css"
import sbp from "@/public/icons/payment/sbp.svg"
import mastercard from "@/public/icons/payment/mastercard.svg"
import mir from "@/public/icons/payment/mir.svg"
import add from "@/public/icons/payment/add.svg"
import { useInformation, useInformationDispatch } from "@/app/contexts/PurchaseContext"
import { seatsData } from "@/app/data/seating"

export default function Payment() {
    const payment = [{ name: 'СБП', icon: sbp }, { name: 'Mastercard', icon: mastercard }, { name: 'Мир', icon: mir }, { name: 'Другая карта', icon: add }];
    const info = useInformation();
    const dispatch = useInformationDispatch();
    let day: string = '';
    let time: string = '';
    if (info.eventName) {
        const date = new Date(info.eventName.ts * 1000);
        day = date.toLocaleString("ru-RU", { month: "long", day: "numeric" });
        time = date.toLocaleString("ru-RU", { hour: "2-digit", minute: "2-digit" });
    }

    return (<div className={`${styles.payment} flex_sb`} >
        <div className={`${styles.payment_method} flex_column`}>
            <p className={styles.payment_title}>Способ оплаты</p>
            <div className="flex_column gap_s">
                <ul className={`${styles.payment_container} flex_column`}>
                    {payment.map((el, idx) => {
                        return (
                            <label className={styles.payment_card} key={idx} onClick={() => dispatch({ type: 'addCard', card: el.name })}>
                                <div className="flex gap_s">
                                    <Image className="icon_payment" src={el.icon} alt={el.name} />
                                    <p>{el.name}</p>
                                </div>
                                <input className={styles.card_input} type="radio" name="radio" />
                                <span className={styles.payment_check_mark}></span>
                            </label>)
                    })}
                </ul>
            </div>
        </div>

        <div className={`${styles.order} flex_column`}>
            <p className={styles.payment_title}>Информация о заказе</p>
            <div className={styles.order_info}>
                <div className={styles.order_item}>
                    <p className="bold">{info.eventName?.name}</p>
                    <p>{`${day}, ${time}, ${info.eventName?.location}`}</p>
                </div>
                <div className={styles.order_item}>
                    {info.seats.map((seatId, idx) => {
                        const seat = seatsData.seats[seatId];
                        return <div className="flex_sb" key={idx}>
                            <p>{`${seat.row} ряд, ${seat.seat_number} место`}</p>
                            <span>{new Intl.NumberFormat("ru-RU").format(seatsData.sectors[seat.sector].price)} ₽</span>
                        </div>
                    })}
                </div>
                <div className={`${styles.order_item} flex_sb`}>
                    <p>Итоговая стоимость</p>
                    <span>{info.totalPrice} ₽</span>
                </div>
            </div>
        </div>
    </div >
    )
}