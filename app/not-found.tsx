import Link from "next/link"

export default function NotFound() {
    return (
        <div className="page-not-found">
            <p>Увы, такой страницы не существует :сс</p>
            <br />
            <p>Перейти на <Link href='/'><span className="special">главную</span></Link></p>
        </div>
    )
}
