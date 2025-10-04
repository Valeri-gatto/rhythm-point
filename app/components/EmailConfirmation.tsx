'use client'

import { useEffect, useRef, useState } from "react"
import { useInformation, useInformationDispatch } from "@/app/contexts/PurchaseContext"
import styles from "@/app/components/events.module.css"
import { DataState, EmailCode, UIState } from "@/app/type"

function splitCode(code: string): EmailCode {
    const length = 6;
    const newCode = (new Array(length)).fill('');
    for (let i = 0; i < Math.min(code.length, newCode.length); i++) {
        newCode[i] = code.charAt(i);
    }
    return newCode
}

export default function EmailConfirmation() {
    const { emailCode, signUpInfo: { email } } = useInformation();
    const input_nums = useRef<HTMLDivElement>(null);
    const [code, setCode] = useState<EmailCode>(splitCode(emailCode));
    const [uiState, setUiState] = useState<UIState>(emailCode ? 'disabled' : 'inactive');
    const [dataState, setDataState] = useState<DataState>(emailCode ? 'valid' : 'editing');
    const dispatch = useInformationDispatch();

    function codeCheck(code: EmailCode): Promise<boolean> {
        const codeStr = code.join('');
        return new Promise((resolve) => {
            setTimeout(() => {
                // simulating server's response
                resolve(codeStr === '000000')
            }, 1500);
        })
    }

    // Data state machine
    useEffect(() => {
        const codeFullyEntered = code[code.length - 1] !== '';
        switch (dataState) {
            case 'editing': {
                if (codeFullyEntered) { // 'editing' -> 'validating'
                    setDataState('validating');
                    codeCheck(code).then((result) => {
                        if (result) {
                            setDataState('valid');
                            dispatch({ type: 'addEmailCode', code: code.join('') });
                        } else {
                            setDataState('invalid');
                            setUiState('inactive'); // disabled -> inactive
                        }
                    })
                }
                break
            }
            case "validating": {
                setUiState('disabled');
                break
            }
            case "invalid": {
                if (!codeFullyEntered) {
                    setDataState('editing');
                }
                break
            }
            case "valid":
                break;
        }
    }, [code, dataState, dispatch])

    useEffect(() => {
        if (uiState === 'active') {
            // Focus on the last cell
            const firstInput = input_nums.current?.childNodes.item(findFirstEmptyIdx(code)) as HTMLInputElement;
            firstInput.focus();
        }
    }, [code, uiState])


    function findLastNumIdx() {
        for (let index = code.length - 1; index > 0; index--) {
            if (code[index] !== '') {
                return index;
            }
        }
        return 0;
    }

    function findFirstEmptyIdx(code: EmailCode) {
        for (let index = 0; index < code.length - 1; index++) {
            if (code[index] === '') {
                return index;
            }
        }
        return code.length - 1;
    }

    function focused() {
        if (uiState !== 'disabled') {
            setUiState('active');
        }
    }

    function blurred() {
        if (uiState === 'active') {
            setUiState('inactive')
        }
    }


    function keyDown(ev: React.KeyboardEvent<HTMLInputElement>) {
        ev.preventDefault();
        if (uiState !== 'active') {
            return
        }

        switch (ev.key) {
            case ('Delete'):
            case ('Backspace'): {
                const newCode = [...code];
                newCode[findLastNumIdx()] = '';
                setCode(newCode);
                break
            }
            case ('Escape'): {
                ev.currentTarget.blur();
                return
            }
            default: {
                if (!/^[0-9]$/.test(ev.key)) {
                    return
                }
                const newCode = [...code];
                newCode[findFirstEmptyIdx(code)] = ev.key;
                setCode(newCode);
            }
        }
    }

    return (
        <>
            <div className="flex_column gap_s">
                <p>На почту <span className="bold">{email}</span> был выслан шестизначный код. Введи его в поле ниже, чтобы продолжить покупку</p>
                <div ref={input_nums} className={dataState === styles.invalid ? styles.invalid_code : styles.code_container} onFocus={focused} onClick={focused} onBlur={blurred} >
                    {code.map((el, idx) => <input readOnly disabled={uiState === 'disabled'} key={idx} className={`${styles.code_num} bold`} max="1" type="number" value={el} onKeyDown={keyDown} />)}
                </div>
                <p style={{ color: "var(--rd-900)" }}>В рамках demo введите код 000000</p>
            </div>
        </>
    )
}