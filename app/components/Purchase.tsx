import { useInformation } from "@/providers/purchase-provider"
import styles from "@/app/cities/[city]/events/buying.module.css"
import Button from "@/app/components/Button"
import Seating from "@/app/components/Seating"
import ContactInformation from "@/app/components/ContactInformation"
import EmailConfirmation from "@/app/components/EmailConfirmation"
import Payment from "@/app/components/Payment"


export default function Purchase() {
    const [info, dispatch] = useInformation();
    const step = info.step;
    const stages = ['Выберите место', 'Введите данные для получения билета', 'Подтвердите почту', 'Оплатите заказ'];

    const confirmation = <>
        <p className="bold">Заказ оплачен</p>
        <p>Билет был направлен на почту <span className="bold">{info.signUpInfo.email}</span></p>
    </>

    return (
        <section className="flex-column section-inner-gap">
            <h1 className="section-header">Покупка билетов</h1>
            <div className="flex-column gap-l">
                <div className="flex-column gap-s">
                    <p className={styles.step}>{stages[step]}</p>
                    <div className={styles["buying-progress-grid"]}>
                        {stages.map((el, idx) => <span key={el} className={step >= idx ? styles["grid-sell-active"] : styles["grid-sell"]} ></span>)}
                    </div>
                </div>
                {step === 0 && <Seating />}
                {step === 1 && <ContactInformation />}
                {step === 2 && <EmailConfirmation />}
                {step === 3 && <Payment />}
                {step === 4 && confirmation}
                <div className={styles["navigation-buttons"]}>
                    {(step > 0) && (step < stages.length) && <Button text='Назад' active={false} onClick={() => dispatch({ type: 'prevStep' })} />}
                    {step !== stages.length
                        ? <Button text={step === 3 ? 'Оплатить' : 'Далее'} active={true} disabled={!info.canProceed[step]} onClick={() => dispatch({ type: 'nextStep' })} />
                        : <Button text='На главную' active={true} onClick={() => { dispatch({ type: 'restart' }) }} />}
                </div>
            </div>
        </section >
    )
}