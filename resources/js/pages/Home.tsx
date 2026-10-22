import { Link } from "@inertiajs/react";
import Layout from "../layouts/layout";
import { useRoute } from "../../../vendor/tightenco/ziggy"

export default function Home({ posts }) {
    const route = useRoute()

    console.log(posts);
    return (
        <>
            <h1 className="bg-green-200 text-3xl">Hello</h1>

            <div>
                {posts.data.map(post => (
                    <div key={post.id} className="p-4 border-b">
                        <div className="text-sm font-light text-slate-600">
                            <span>Postado em: </span>
                            <span>{new Date(post.created_at).toLocaleTimeString()}</span>
                        </div>


                        <p className="font-medium">{post.body}</p>

                        <Link href={`/posts/${post.id}`} className="text-blue-500 font-semibold">Ver mais</Link>

                        {/* <Link href={route('posts.show', post)} className="text-blue-500 font-semibold">Ver mais</Link> */}
                    </div>
                ))}
            </div>
            <div className="py-12 px-4">
                {posts.links.map((link) => (
                    link.url ?
                        <Link
                            key={link.label}
                            href={link.url}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                            className={`p-1 mx-1 ${link.active ? "text-blue-500 font-bold" : ""}`}
                        />
                        :
                        <span
                            key={link.label}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                            className="p-1 mx-1 text-slate-300"
                        ></span>
                ))}
            </div>
        </>
    )
}

Home.layout = page => <Layout children={page} />