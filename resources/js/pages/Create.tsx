import { useForm } from "@inertiajs/react";
import Layout from "../layouts/layout";

export default function Create() {
    const { data, setData, post, errors, processing } = useForm({
        body: "",
    });
    
    function enviar(e) {
        e.preventDefault();
        post("/posts");
    };
    console.log(errors);

    return (
        <>
            <h1 className="flex justify-center font-bold text-4xl mt-8 mb-8">Criar nova postagem</h1>

            <div className="w-1/2 mx-auto justify-center flex">
                <form onSubmit={enviar}>
                    <textarea rows={10} className={errors.body && '!ring-red-500'} value={data.body} onChange={(e) => setData('body', e.target.value)}
                    ></textarea>

                    {errors.body && <p className="text-red-500 font-bold">{errors.body}</p>}

                    <br />
                    <button className="bg-blue-400 text-white h-10 w-50 mt-4 disabled:grayscale-100" disabled={processing}>Criar post</button>
                </form>
            </div>
        </>
    )
}
Create.layout = page => <Layout children={page} />