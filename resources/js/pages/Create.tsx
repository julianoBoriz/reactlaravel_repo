import { useForm } from "@inertiajs/react";

export default function Create() {
    console.log(useForm());
    return (
        <>
            <h1>Criar nova postagem</h1>

            <div className="w-1/2 mx-auto">
                <form>
                    <textarea rows={10}></textarea>
                    <br />
                    <button className="bg-blue-400 text-white h-10 w-50 mt-4">Criar post</button>
                </form>
            </div>
        </>
    )
}