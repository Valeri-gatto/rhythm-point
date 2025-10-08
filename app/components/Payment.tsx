import styles from "@/app/events/buying.module.css"
import Sbp from "@/public/icons/payment/sbp.svg"
import Mastercard from "@/public/icons/payment/mastercard.svg"
import Mir from "@/public/icons/payment/mir.svg"
import AddCard from "@/public/icons/payment/add_card.svg"
import { useInformation } from "@/providers/purchase-provider"
import { seatsData } from "@/app/data/seating"

export default function Payment() {
    const payment = [{ name: 'СБП', icon: <Sbp className="icon_payment" /> }, { name: 'Mastercard', icon: <Mastercard className="icon_payment" /> }, { name: 'Мир', icon: <Mir className="icon_payment" /> }];
    const [info, dispatch] = useInformation();
    let day: string = '';
    let time: string = '';
    if (info.eventName) {
        const date = new Date(info.eventName.ts * 1000);
        day = date.toLocaleString("ru-RU", { month: "long", day: "numeric" });
        time = date.toLocaleString("ru-RU", { hour: "2-digit", minute: "2-digit" });
    }

    return (<div className={`${styles.payment} flex_sb`}>
        <div className={`${styles.payment_method} flex_column`}>
            <p className={styles.payment_title}>Способ оплаты</p>
            <div className={`${styles.payment_container} flex_column`}>
                {payment.map((el, idx) => {
                    return (<>
                        <label className={styles.payment_card} key={idx} onClick={() => dispatch({ type: 'addCard', card: el.name })} id={`label-for-${el.name}`}>
                            <div className="flex gap_s">
                                {el.icon}
                                <p>{el.name}</p>
                            </div>
                            <input className={styles.card_input} type="radio" name="radio" aria-labelledby={`label-for-${el.name}`} />
                            <span className={styles.payment_check_mark}></span>
                        </label>
                        <hr className={styles.line} aria-hidden="true" />
                    </>)
                })}
                <label className={styles.payment_card} onClick={() => dispatch({ type: 'addCard', card: 'another' })}>
                    <div className="flex gap_s" id="label-for-another-card">
                        <AddCard className={`${styles.add_card} icon_payment`} />
                        <p>Другая карта</p>
                    </div>
                    <input className={styles.card_input} type="radio" name="radio" aria-labelledby="label-for-another-card" />
                    <span className={styles.payment_check_mark}></span>
                </label>
            </div>
        </div>

        <div className={`${styles.order} flex_column`}>
            <p className={styles.payment_title}>Информация о заказе</p>
            <div className={styles.order_info}>
                <div className={styles.order_item}>
                    <p className="bold">{info.eventName?.name}</p>
                    <p>{`${day}, ${time}, ${info.eventName?.location}`}</p>
                </div>
                <hr className={styles.line} aria-hidden="true" />
                <div className={styles.order_item}>
                    {info.seats.map((seatId, idx) => {
                        const seat = seatsData.seats[seatId];
                        return <div className="flex_sb" key={idx}>
                            <p>{`${seat.row} ряд, ${seat.seat_number} место`}</p>
                            <span>{new Intl.NumberFormat("ru-RU").format(seatsData.sectors[seat.sector].price)} ₽</span>
                        </div>
                    })}
                </div>
                <hr className={styles.line} aria-hidden="true" />
                <div className={`${styles.order_item} flex_sb`}>
                    <p>Итоговая стоимость</p>
                    <span>{info.totalPrice} ₽</span>
                </div>
            </div>
        </div>
    </div >
    )
}