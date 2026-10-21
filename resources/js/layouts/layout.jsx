import { Link } from "@inertiajs/react";

export default function layout({children}) {
    return(
        <>
        <header>
            <nav className="bg-blue-900 text-white text-3xl flex justify-around h-32 items-center">
                <Link className="hover:bg-blue-500 h-auto" href="/">Home</Link>
                <Link className="hover:bg-blue-500 h-auto" href="/posts/create">Criar</Link>
            </nav>
        </header>
        <main>
            {children}
        </main>
        </>
    )
}