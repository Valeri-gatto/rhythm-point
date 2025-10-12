import Input from "react-phone-number-input"
import { useInformation } from "@/providers/purchase-provider"
import styles from "@/app/cities/[city]/events/buying.module.css"
import { SignUpFormState } from "@/app/type"

export default function ContactInformation() {
    const [{ signUpInfo }, dispatch] = useInformation();

    function updateFormData<N extends keyof SignUpFormState>(name: N, value: SignUpFormState[N]) {
        const newData = { ...signUpInfo, [name]: value };
        dispatch({
            type: 'addContactInfo',
            info: newData,
        })
    }

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        const { name, value } = e.currentTarget;
        updateFormData(name as keyof SignUpFormState, value);
    }

    return (
        <>
            <div className={styles.data}>
                <div className={styles.name} >
                    <label id="label-for-username">Имя
                        <input className={signUpInfo.validity.name ? styles["data-input"] : `${styles["data-input"]} invalid-data`} value={signUpInfo.name} name="name" type="text" placeholder="Иван" onChange={handleChange} autoComplete="off" aria-labelledby="label-for-username" />
                    </label>
                </div>
                <div className={styles.surname}>
                    <label id="label-for-surname">Фамилия
                        <input className={signUpInfo.validity.surname ? styles["data-input"] : `${styles["data-input"]} invalid-data`} value={signUpInfo.surname} name="surname" type="text" placeholder="Иванов" onChange={handleChange} autoComplete="off" aria-labelledby="label-for-surname" />
                    </label>
                </div>
                <div className={styles.phone}>
                    <label id="label-for-phone_number">Номер телефона
                        <Input
                            className={!signUpInfo.validity.phone ? styles.invalid : ''}
                            placeholder="+7 900 555-35-35"
                            withCountryCallingCode
                            international
                            defaultCountry="RU"
                            value={signUpInfo.phone}
                            onChange={(phoneNum) => updateFormData('phone', phoneNum)}
                            autoComplete="off"
                            aria-labelledby="label-for-phone_number"
                        />
                    </label>
                </div>
                <div className={styles.mail}>
                    <label id="label-for-mail">Адрес электронной почты
                        <input className={signUpInfo.validity.email ? styles["data-input"] : `${styles["data-input"]} invalid-data`} value={signUpInfo.email} name="email" type="email" placeholder="ivanov@yandex.ru" onChange={handleChange} autoComplete="off" aria-labelledby="label-for-mail" />
                    </label>
                </div>
                <form className={`${styles.tos} flex gap-s`}>
                    <input className={styles["tos-input"]} checked={signUpInfo.tosAgreed} type="checkbox" id="tos_checkbox" onChange={(ev) => updateFormData('tosAgreed', ev.currentTarget.checked)} />
                    <label htmlFor="tos_checkbox">
                        Я подтверждаю своё согласие с условиями Пользовательского соглашения, Политики конфиденциальности и Обработки персональных данных
                    </label>
                </form>
            </div >
        </>
    )
}