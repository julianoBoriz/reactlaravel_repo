import { Link } from "@inertiajs/react";

export default function layout({children}) {
    return(
        <>
        <header>
            <nav className="bg-blue-900 text-white text-3xl flex flex- justify-around">
                <Link className="hover:bg-blue-500" href="/">Home</Link>
                <Link className="hover:bg-blue-500" href="/posts/create">Criar</Link>
            </nav>
        </header>
        <main>
            {children}
        </main>
        </>
    )
}