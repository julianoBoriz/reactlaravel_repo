import { Link } from "@inertiajs/react";
import Layout from "../layouts/layout";

function Home({ user }) {
    return (
        <>
            <h1 className="bg-green-200 text-3xl">Hello {user}</h1>
            <Link className="bg-cyan-500 hover:bg-cyan-600 text-2xl text-white" href={"/teste"}>
            Teste
            </Link>
        </>
    )
}

Home.layout = page => <Layout children={page} />

export default Home;