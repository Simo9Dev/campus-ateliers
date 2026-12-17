
export default function CarteAtelier({titre,niveau,places}){
    return(<>
<article>
    <h2>{titre}</h2>
    <p>{niveau}</p>
    <p>{places}</p>
    <button>S’inscrire</button>
</article>

</>)

}