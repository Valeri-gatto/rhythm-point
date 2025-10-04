import styles from "@/app/components/events.module.css"
import Image from "next/image"
import { groupSeatsByRow, seatsData } from "@/app/data/seating"
import close from "@/public/icons/group.svg"
import { useInformation, useInformationDispatch } from "@/app/contexts/PurchaseContext"
import Seat from "@/app/components/Seat"

export default function Seating() {
    const hallData = seatsData;
    const { seats, totalPrice } = useInformation();
    const dispatch = useInformationDispatch();
    const groupedSeats = groupSeatsByRow(hallData.seats);

    function handleSeatClick(seatId: string, price: number) {
        if (hallData.seats[seatId]?.isOccupied) {
            return
        }
        dispatch({
            type: 'seatClicked',
            seat: seatId,
            price,
        })
    };

    return (
        <div className="flex flex_column">
            <div className={`${styles.scene} flex_column`}>
                <div className="flex">
                    {Object.values(hallData.sectors).map((sector, idx) => <div className={`${styles.price} flex_sb`} key={idx}>
                        <span className={styles.price_color} style={{ backgroundColor: `${sector.color}` }}></span>
                        <span>{new Intl.NumberFormat("ru-RU").format(sector.price)}</span></div>)}
                </div>

                <div className={styles.seats}>
                    <p>Сцена</p>
                    {groupedSeats.map((row, rowNumber) => (
                        <div key={rowNumber} className={styles.seats_row}>
                            <p>{rowNumber}</p>
                            <br />
                            {row.map(seatId => {
                                const seat = hallData.seats[seatId];
                                const sector = hallData.sectors[seat.sector]
                                return <Seat key={seatId} sector={sector} seat={seat} isSelected={seats.includes(seatId)} onSeatClick={() => handleSeatClick(seatId, sector.price)} />
                            })}
                            <br />
                            <p>{rowNumber}</p>
                        </div>
                    ))
                    }
                </div>
            </div>
            <div className="flex_sb gap_s">
                <div className={styles.selected_seats_container}>
                    {seats.map((seatId, idx) => {
                        const seat = hallData.seats[seatId];
                        const price = hallData.sectors[seat.sector].price;
                        return <div key={idx} className={`${styles.selected_seats} flex_sb`}>
                            <div className={`${styles.selected_seats_info} flex_column`}>
                                <p className={styles.place}>{seat.row} ряд, {seat.seat_number} место</p>
                                <p>{new Intl.NumberFormat("ru-RU").format(price)} ₽</p>
                            </div>
                            <Image className={styles.icon_close} src={close} alt="close" onClick={() => handleSeatClick(seatId, price)} />
                            {/* <button className="about_event__buying_progress_seats_selected_close header__icon_close" onClick={() => handleSeatClick(seatId, price)}></button> */}
                        </div>;
                    })}
                </div>
                <div className={styles.seats_common}>
                    {seats.length > 0 && <p>Выбрано билетов: <span className="bold">{seats.length} <br /> {new Intl.NumberFormat("ru-RU").format(totalPrice)}</span>₽</p>}
                </div>
            </div>
        </div >
    )
}