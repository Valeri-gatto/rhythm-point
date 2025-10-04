import { SeatProps } from "@/app/type"
import styles from "@/app/components/events.module.css"


export default function Seat({ sector, seat, isSelected, onSeatClick }: SeatProps) {
    const getSeatClassName = () => {
        let className = styles.seat;
        if (seat.isOccupied) {
            className += styles.occupied;
        } else if (isSelected) {
            className += styles.selected;
        }
        return className;
    };

    return <div className={getSeatClassName()} style={{ backgroundColor: `${sector.color}` }} onClick={onSeatClick}></div>
}