import { ButtonProps } from "@/app/type"

export default function Button({ text, active, disabled, onClick }: ButtonProps) {
    return (
        <button onClick={onClick} className={active ? "button button-active" : "button"} disabled={disabled} >
            {text}
        </button>
    )
}