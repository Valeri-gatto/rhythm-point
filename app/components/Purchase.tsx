import { useInformation, useInformationDispatch } from "@/app/contexts/PurchaseContext"
import styles from "@/app/components/events.module.css"
import Button from "@/app/components/Button"
import Seating from "@/app/components/Seating"
import ContactInformation from "@/app/components/ContactInformation"
import EmailConfirmation from "@/app/components/EmailConfirmation"
import Payment from "@/app/components/Payment"


export default function Purchase() {
    const info = useInformation();
    const step = info.step;
    const stages = ['Выберите место', 'Введите данные для получения билета', 'Подтвердите почту', 'Оплатите заказ'];
    const dispatch = useInformationDispatch();

    const confirmation = <>
        <p className="bold">Заказ оплачен</p>
        <p>Билет был направлен на почту <span className="bold">{info.signUpInfo.email}</span></p>
    </>

    return (
        <section className="flex_column section_inner_gap">
            <h1 className="section_header">Покупка билетов</h1>
            <div className="flex_column gap_l">
                <div className="flex_column gap_s">
                    <p className={styles.step}>{stages[step]}</p>
                    <div className={styles.buying_progress_grid}>
                        {stages.map((el, idx) => <span key={el} className={step >= idx ? styles.grid_sell_active : styles.grid_sell} ></span>)}
                    </div>
                </div>
                {step === 0 && <Seating />}
                {step === 1 && <ContactInformation />}
                {step === 2 && <EmailConfirmation />}
                {step === 3 && <Payment />}
                {step === 4 && confirmation}
                <div className={styles.navigation_buttons}>
                    {step > 0 && <Button text='Назад' active={false} onClick={() => dispatch({ type: 'prevStep' })} />}
                    <Button text={step === 3 ? 'Оплатить' : 'Далее'} active={true} disabled={!info.canProceed[step]} onClick={() => dispatch({ type: 'nextStep' })} />
                    {step === stages.length && <Button text='На главную' active={true} onClick={() => { dispatch({ type: 'restart' }) }} />}
                </div>
            </div>
        </section >
    )
}