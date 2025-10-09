'use client'

import { useEffect, useState } from "react"
import Image from "next/image"
import styles from "@/app/genres/genres.module.css"
import resultImg from "@/public/img/test/test_img.png"
import defaultImg from "@/public/img/test/melody.png"
import { PartOfGenres } from "@/app/type"
import { test, testResult } from "@/app/data/test"
import Button from "@/app/components/Button"

export default function GenresTest() {
    const [stageTest, setStageTest] = useState(-1);
    const [resultGenre, setResultGenre] = useState<PartOfGenres | undefined>();
    const [choices, setChoices] = useState<number[]>([]);
    const [clicked, setClicked] = useState(false);

    function selectedAnswer(idx: number) {
        const old_choice = [...choices];
        old_choice[stageTest] = idx;
        setChoices(old_choice);
        setClicked(true);
    };

    useEffect(() => {
        if (!clicked) {
            return
        }
        const remember = setTimeout(() => {
            if (stageTest === test.length - 1) {
                const counts: Partial<{ [key in PartOfGenres]: number }> = {};
                choices.forEach((chosen, q_number) => {
                    const chosen_genre = test[q_number].answers[chosen].genre;
                    counts[chosen_genre] = (counts[chosen_genre] || 0) + 1;
                });

                let maxKey: PartOfGenres = 'pop';
                let maxCount = 0;
                for (const [genre, count] of Object.entries(counts)) {
                    if (count > maxCount) {
                        maxCount = count;
                        maxKey = genre as PartOfGenres;
                    }
                }
                setResultGenre(maxKey);
            }
            setStageTest(stageTest + 1);
        }, 600)
        return () => clearTimeout(remember);
    }, [clicked, choices, stageTest])

    useEffect(() => {
        setClicked(false)
    }, [stageTest])

    let testBody;
    switch (stageTest) {
        case -1:
            testBody =
                <>
                    <h1 className="section-header">Какой жанр тебе подходит?</h1>
                    <p>Мы все разные, и у каждого из нас есть свой уникальный музыкальный вкус. Но какой жанр действительно резонирует с твоей личностью? Пройди тест и узнай, какой музыкальный жанр подходит именно тебе</p>
                    <div className={styles["test-button"]}>
                        <Button text='Начать' active={true} onClick={() => setStageTest(0)} />
                    </div>
                </>
            break;
        case test.length:
            testBody =
                <>
                    <h1 className="section-header">Музыка для твоей души — {testResult[resultGenre || 'pop'].genre}</h1>
                    <p>{testResult[resultGenre || 'pop'].description}</p>
                    <div className={styles["test-button"]}>
                        <Button text='Пройти ещё раз' active={true} onClick={() => { setStageTest(0); setResultGenre(undefined); setChoices([]) }} />
                    </div>
                </>
            break;
        default:
            testBody =
                <>
                    <div>
                        <span>{stageTest + 1} из {test.length}</span>
                        <p>{test[stageTest].question}</p>
                    </div>
                    <ul>
                        {test[stageTest].answers.map((answer, index) => {
                            return (
                                <label className={styles["test-answer"]} key={index} onClick={() => selectedAnswer(index)} id={`label-for-${answer.text}`} role="button"> {answer.text}
                                    <input aria-labelledby={`label-for-${answer.text}`} className={styles["test-input"]} type="radio" name="radio" checked={choices[stageTest] === index} readOnly />
                                    <span className={styles["test-check-mark"]}></span>
                                </label>
                            )
                        })}
                    </ul>
                    {stageTest !== 0 &&
                        <div className={styles["test-button"]}>
                            <Button text='Назад' active={false} onClick={() => setStageTest(stageTest - 1)} />
                        </div>
                    }
                </>
            break;
    }


    return (
        <section className="flex-sb" aria-labelledby="test-your-genre">
            <div className={`${styles.test} flex-column`}>
                {testBody}
            </div>
            <Image className={styles["test-img"]} src={resultGenre ? resultImg : defaultImg} alt="music" />
        </section >
    )
}