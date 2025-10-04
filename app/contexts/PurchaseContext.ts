'use client'

import { createContext, Dispatch, useContext, useReducer } from 'react'
import { isValidPhoneNumber } from 'react-phone-number-input'
import { Actions, PurchaseInformation, PurchaseProviderProps, SignUpFormStateWithValidity } from '@/app/type'

const initialData: PurchaseInformation = {
    signUpInfo: {
        name: '',
        surname: '',
        phone: undefined,
        email: '',
        tosAgreed: false,
        validity: {
            name: false,
            surname: false,
            phone: false,
            email: false,
        }
    },
    step: 0,
    canProceed: [false, false, false, false, false],
    seats: [],
    totalPrice: 0,
    emailCode: '',
    card: '',
    eventName: undefined,
};

const PurchaseContext = createContext<PurchaseInformation>({} as PurchaseInformation);
const PurchaseDispatchContext = createContext<React.Dispatch<Actions>>({} as Dispatch<Actions>);

export function PurchaseProvider({ children, eventName }: PurchaseProviderProps) {
    const [information, dispatch] = useReducer(
        informationReducer,
        {
            ...initialData,
            eventName
        },
    );

    return

    // (
    // <PurchaseDispatchContext.Provider value= { dispatch } >
    // <PurchaseContext.Provider value={ information }>
    //     { children }
    //     </PurchaseContext.Provider>
    //     </PurchaseDispatchContext.Provider>
    // );
}

export function useInformation() {
    return useContext(PurchaseContext);
}

export function useInformationDispatch() {
    return useContext(PurchaseDispatchContext);
}

function informationReducer(information: PurchaseInformation, action: Actions): PurchaseInformation {
    function setCanProceed(val: boolean) {
        const canProceed = [...information.canProceed];
        canProceed[information.step] = val;
        return canProceed;
    };
    switch (action.type) {
        case 'nextStep': {
            return {
                ...information,
                step: information.step + 1,
            }
        }
        case 'prevStep': {
            return {
                ...information,
                step: information.step - 1,
            }
        }
        case 'addContactInfo': {
            function mailValid(mail: string): boolean {
                const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
                return regex.test(mail);
            }
            function nameValid(name: string): boolean {
                const regex = /^[а-яА-ЯёЁa-zA-Z]+([-'][а-яА-ЯёЁa-zA-Z]+)*(\s+[а-яА-ЯёЁa-zA-Z]+([-'][а-яА-八-ЯёЁa-zA-Z]+)*)*$/;
                return regex.test(name);
            }
            const validity: SignUpFormStateWithValidity["validity"] = {
                name: nameValid(action.info.name),
                surname: nameValid(action.info.surname),
                email: mailValid(action.info.email),
                phone: !!action.info.phone && isValidPhoneNumber(action.info.phone),
            }

            return {
                ...information,
                signUpInfo: {
                    ...action.info,
                    validity,
                },
                canProceed: setCanProceed(action.info.tosAgreed && Object.values(validity).every(el => el)),
            }
        }
        case 'addEmailCode': {
            return {
                ...information,
                emailCode: action.code,
                step: information.step + 1,
                canProceed: setCanProceed(true),
            }
        }
        case 'seatClicked': {
            const seatIdx = information.seats.findIndex(el => el === action.seat);
            const newSeats = [...information.seats];
            let newPrice = information.totalPrice;
            if (seatIdx === -1) {
                newSeats.push(action.seat);
                newPrice += action.price;
            } else {
                newSeats.splice(seatIdx, 1);
                newPrice -= action.price;
            }
            return {
                ...information,
                seats: newSeats,
                canProceed: setCanProceed(newSeats.length > 0),
                totalPrice: newPrice,
            }
        }
        case 'addCard': {
            return {
                ...information,
                card: action.card,
                canProceed: setCanProceed(true),
            }
        }
        case 'restart': {
            return {
                ...initialData,
            }
        }
        default:
            throw new Error('Unknown action type')
    }
}