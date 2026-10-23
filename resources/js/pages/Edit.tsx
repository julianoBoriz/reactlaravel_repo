import { Head, useForm } from "@inertiajs/react";
import Layout from "../layouts/layout";
import { useRoute } from "../../../vendor/tightenco/ziggy/src/js";

export default function Create({ post }) {
    const route = useRoute();
    const { data, setData, put, errors, processing } = useForm({
        body: post.body,
    });
    
    function enviar(e) {
        e.preventDefault();
        // 
        put(route('posts.update', post));
    };
    console.log(errors);

    return (
        <>
        <Head title="Editar"/>
            <h1 className="flex justify-center font-bold text-4xl mt-8 mb-8">Editar a postagem</h1>

            <div className="w-1/2 mx-auto justify-center flex">
                <form onSubmit={enviar}>
                    <textarea rows={10} className={errors.body && '!ring-red-500'} value={data.body} onChange={(e) => setData('body', e.target.value)}
                    ></textarea>

                    {errors.body && <p className="text-red-500 font-bold">{errors.body}</p>}

                    <br />
                    <button className="bg-blue-400 text-white h-10 w-50 mt-4 disabled:grayscale-100" disabled={processing}>Editar post</button>
                </form>
            </div>
        </>
    )
}
Edit.layout = page => <Layout children={page} />