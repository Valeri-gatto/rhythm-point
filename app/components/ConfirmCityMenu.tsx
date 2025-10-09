import styles from "@/app/header.module.css"
import { ConfirmCityMenuProps } from "../type"
import Button from "@/app/components/Button"
import { useParams } from "next/navigation";
import { getRussianCity } from "../data/cities";

export default function ConfirmCityMenu({ change, confirm }: ConfirmCityMenuProps) {
    const city = useParams<{ city: string }>().city;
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