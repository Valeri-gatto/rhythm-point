import Input from "react-phone-number-input"
import { useInformation } from "@/providers/purchase-provider"
import styles from "@/app/events/buying.module.css"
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
                    <label>Имя
                        <input className={signUpInfo.validity.name ? styles.data_input : `${styles.data_input} invalid_data`} value={signUpInfo.name} name="name" type="text" placeholder="Иван" onChange={handleChange} autoComplete="off" />
                    </label>
                </div>
                <div className={styles.surname}>
                    <label>Фамилия
                        <input className={signUpInfo.validity.surname ? styles.data_input : `${styles.data_input} invalid_data`} value={signUpInfo.surname} name="surname" type="text" placeholder="Иванов" onChange={handleChange} autoComplete="off" />
                    </label>
                </div>
                <div className={styles.phone}>
                    <label>Номер телефона
                        <Input
                            className={!signUpInfo.validity.phone ? styles.invalid : ''}
                            placeholder="+7 900 555-35-35"
                            withCountryCallingCode
                            international
                            defaultCountry="RU"
                            value={signUpInfo.phone}
                            onChange={(phoneNum) => updateFormData('phone', phoneNum)}
                            autoComplete="off" />
                    </label>
                </div>
                <div className={styles.mail}>
                    <label>Адрес электронной почты
                        <input className={signUpInfo.validity.email ? styles.data_input : `${styles.data_input} invalid_data`} value={signUpInfo.email} name="email" type="email" placeholder="ivanov@yandex.ru" onChange={handleChange} autoComplete="off" />
                    </label>
                </div>
                <form className={`${styles.tos} flex gap_s`}>
                    <input className={styles.tos_input} checked={signUpInfo.tosAgreed} type="checkbox" id="tos_checkbox" onChange={(ev) => updateFormData('tosAgreed', ev.currentTarget.checked)} />
                    <label htmlFor="tos_checkbox">
                        Я подтверждаю своё согласие с условиями Пользовательского соглашения, Политики конфиденциальности и Обработки персональных данных
                    </label>
                </form>
            </div >
        </>
    )
}