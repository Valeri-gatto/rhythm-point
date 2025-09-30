import styles from "@/app/components/header.module.css"
import { ConfirmCityMenuProps } from "../type"
import Button from "@/app/components/Button"

export default function ConfirmCityMenu({ city, change, confirm }: ConfirmCityMenuProps) {
    return (
        <div className={`${styles.confirm_city} flex_column`}>
            <span>
                Ваш город {city}?
            </span>
            <div className={`${styles.confirm_city_buttons} flex_column`}>
                <Button text="Да" active={true} onClick={() => confirm()} />
                <Button text="Сменить" active={false} onClick={() => change()} />
            </div>
        </div >
    )
}