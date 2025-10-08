import styles from "@/app/header.module.css"
import { ConfirmCityMenuProps } from "../type"
import Button from "@/app/components/Button"

export default function ConfirmCityMenu({ city, change, confirm }: ConfirmCityMenuProps) {
    return (
        <div className={`${styles["confirm-city"]} flex-column`}>
            <span>
                Ваш город {city}?
            </span>
            <div className={`${styles["confirm-city-buttons"]} flex`}>
                <Button text="Да" active={true} onClick={() => confirm()} />
                <Button text="Сменить" active={false} onClick={() => change()} />
            </div>
        </div >
    )
}