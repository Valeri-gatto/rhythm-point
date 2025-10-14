'use client'

import { useEffect, useRef, useState } from "react"
import { useInformation } from "@/providers/purchase-provider"
import styles from "@/app/cities/[city]/events/buying.module.css"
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
    const [{ emailCode, signUpInfo: { email } }, dispatch] = useInformation();
    const input_nums = useRef<HTMLDivElement>(null);
    const [code, setCode] = useState<EmailCode>(splitCode(emailCode));
    const [uiState, setUiState] = useState<UIState>(emailCode ? 'disabled' : 'inactive');
    const [dataState, setDataState] = useState<DataState>(emailCode ? 'valid' : 'editing');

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
            const idx = findLastNumIdx(code);
            const firstInput = input_nums.current?.childNodes.item(idx) as HTMLInputElement;
            // it's a horrible hack to get selection position updates working on android/chrome
            // GOD PLEASE NO, NO, NOOOOOOOOOOO
            setTimeout(() => {
                firstInput.selectionEnd = 1;
                firstInput.selectionStart = 1;
            }, 0)
            firstInput.value = code[idx];
            firstInput.focus();
        }
    }, [code, uiState])


    function findLastNumIdx(code: EmailCode) {
        for (let index = code.length - 1; index > 0; index--) {
            if (code[index] !== '') {
                return index;
            }
        }
        return 0;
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


    function handleChange(ev: React.ChangeEvent<HTMLInputElement>) {
        if (uiState !== 'active') {
            return
        }
        const value = ev.currentTarget.value.replaceAll(/[^0-9]/g, "");
        const newCode = [...code];
        const pos = findLastNumIdx(newCode);
        newCode[pos] = "";
        for (let i = 0; i + pos < newCode.length && i < value.length; i++) {
            newCode[pos + i] = value[i];
        }
        setCode(newCode);
    }

    function handleKeyDown(ev: React.KeyboardEvent<HTMLInputElement>) {
        if (ev.key.length == 1 && !ev.key.match(/[0-9]/)) {
            ev.preventDefault();
        } else if (ev.key === "Delete") {
            const newCode = [...code];
            newCode[findLastNumIdx(newCode)] = '';
            setCode(newCode);
            ev.preventDefault();
        } else if (ev.key === "Escape") {
            ev.currentTarget.blur();
        }
    }

    return (
        <>
            <div className="flex-column gap-s">
                <p>На почту <span className="bold">{email}</span> был выслан шестизначный код. Введи его в поле ниже, чтобы продолжить покупку</p>
                <div ref={input_nums} className={dataState === styles.invalid ? styles["invalid-code"] : styles["code-container"]} onFocus={focused} onClick={focused} onBlur={blurred} role="button" >
                    {code.map((el, idx) => <input disabled={uiState === 'disabled'} key={idx} className={`${styles["code-num"]} bold`} inputMode="numeric" onKeyDown={handleKeyDown} type="text" value={el} onChange={handleChange} />)}
                </div>
                <p style={{ color: "var(--rd-900)" }}>В рамках demo введите код 000000</p>
            </div>
        </>
    )
}