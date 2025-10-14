import styles from "@/app/cities/[city]/events/buying.module.css"
import Sbp from "@/public/icons/payment/sbp.svg"
import Mastercard from "@/public/icons/payment/mastercard.svg"
import Mir from "@/public/icons/payment/mir.svg"
import AddCard from "@/public/icons/payment/add_card.svg"
import { useInformation } from "@/providers/purchase-provider"
import { seatsData } from "@/app/data/seating"

export default function Payment() {
    const payment = [{ name: 'СБП', icon: <Sbp className="icon-payment" /> }, { name: 'Mastercard', icon: <Mastercard className="icon-payment" /> }, { name: 'Мир', icon: <Mir className="icon-payment" /> }];
    const [info, dispatch] = useInformation();
    let day: string = '';
    let time: string = '';
    if (info.eventName) {
        const date = new Date(info.eventName.ts * 1000);
        day = date.toLocaleString("ru-RU", { month: "long", day: "numeric" });
        time = date.toLocaleString("ru-RU", { hour: "2-digit", minute: "2-digit" });
    }

    return (<div className={`${styles.payment} flex-sb`}>
        <div className={`${styles["payment-method"]} flex-column`}>
            <p className={styles["payment-title"]}>Способ оплаты</p>
            <div className={`${styles["payment-container"]} flex-column`}>
                {payment.map((el, idx) => {
                    return (<div key={idx}>
                        <label className={styles["payment-card"]} onClick={() => dispatch({ type: 'addCard', card: el.name })} id={`label-for-${el.name}`}>
                            <div className="flex gap-s">
                                {el.icon}
                                <p>{el.name}</p>
                            </div>
                            <input className={styles["card-input"]} type="radio" name="radio" aria-labelledby={`label-for-${el.name}`} />
                            <span className={styles["payment-check-mark"]}></span>
                        </label>
                        <hr className={styles.line} aria-hidden="true" />
                    </div>)
                })}
                <label className={styles["payment-card"]} onClick={() => dispatch({ type: 'addCard', card: 'another' })}>
                    <div className="flex gap-s" id="label-for-another-card">
                        <AddCard className={`${styles["add-card"]} icon-payment`} />
                        <p>Другая карта</p>
                    </div>
                    <input className={styles["card-input"]} type="radio" name="radio" aria-labelledby="label-for-another-card" />
                    <span className={styles["payment-check-mark"]}></span>
                </label>
            </div>
        </div>

        <div className={`${styles.order} flex-column`}>
            <p className={styles["payment-title"]}>Информация о заказе</p>
            <div className={styles["order-info"]}>
                <div className={styles["order-item"]}>
                    <p className="bold">{info.eventName.name}</p>
                    <p>{`${day}, ${time}, ${info.eventName.location}`}</p>
                </div>
                <hr className={styles.line} aria-hidden="true" />
                <div className={styles["order-item"]}>
                    {info.seats.map((seatId, idx) => {
                        const seat = seatsData.seats[seatId];
                        return <div className="flex-sb" key={idx}>
                            <p>{`${seat.row} ряд, ${seat.seat_number} место`}</p>
                            <span>{new Intl.NumberFormat("ru-RU").format(seatsData.sectors[seat.sector].price)} ₽</span>
                        </div>
                    })}
                </div>
                <hr className={styles.line} aria-hidden="true" />
                <div className={`${styles["order-item"]} flex-sb`}>
                    <p>Итоговая стоимость</p>
                    <span>{info.totalPrice} ₽</span>
                </div>
            </div>
        </div>
    </div >
    )
}