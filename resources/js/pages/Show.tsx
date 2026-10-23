import { Link, useForm } from "@inertiajs/react";
import { useRoute } from "../../../vendor/tightenco/ziggy/src/js";

export default function Show({ post }) {
    const { delete:destroy } = useForm();
    const route = useRoute();
    function enviar(e) {
        e.preventDefault();
        destroy(`/posts/${post.id}`);
    }
    console.log(useForm());
    
    return (
        <>
        <div className="p-4 border-b">
            <div className="text-sm font-light text-slate-600">
                <span>Postado em: </span>
                <span>{new Date(post.created_at).toLocaleTimeString()}</span>
            </div>


            <p className="font-medium">{post.body}</p>

            <div className="flex items-center justify-end gap-2">
                <form onSubmit={enviar}>
                    <button className="bg-red-500 rounded-md text-sm px-4 py-1 text-white">Delete</button>
                </form>
                {/* <Link href={`/posts/${post.id}/edit`} className="bg-green-400 rounded-md text-sm px-4 py-1 text-white">Atualizar</Link> */}
                <Link href={route('posts.edit', post)} className="bg-green-400 rounded-md text-sm px-4 py-1 text-white">Atualizar</Link>
            </div>
        </div>
        </>
    )
}