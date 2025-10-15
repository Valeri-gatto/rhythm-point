import styles from "@/app/header.module.css"
import { ConfirmCityMenuProps } from "@/app/type"
import Button from "@/app/components/Button"
import { getRussianCity } from "@/app/data/cities"

export default function ConfirmCityMenu({ city, change, confirm }: ConfirmCityMenuProps) {
    const rusCity = getRussianCity(city);

    return (
        <div className={`${styles["confirm-city"]} flex-column`}>
            <span>
                Ваш город {rusCity}?
            </span>
            <div className={`${styles["confirm-city-buttons"]} flex`}>
                <Button text="Да" active={true} onClick={() => confirm()} />
                <Button text="Сменить" active={false} onClick={() => change()} />
            </div>
        </div >
    )
}