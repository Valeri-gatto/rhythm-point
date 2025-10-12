import { SeatProps } from "@/app/type"
import styles from "@/app/cities/[city]/events/buying.module.css"

export default function Seat({ sector, seat, isSelected, onSeatClick }: SeatProps) {
    const getSeatClassName = () => {
        let className = styles.seat;
        if (seat.isOccupied) {
            className = styles["seat-occupied"];
        } else if (isSelected) {
            className = styles["seat-selected"];
        }
        return className;
    };

    return <div className={getSeatClassName()} style={{ backgroundColor: `${sector.color}` }} onClick={onSeatClick} role="button"></div>
}