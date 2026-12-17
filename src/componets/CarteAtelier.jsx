
export default function CarteAtelier({style,id,titre,niveau,places,selectionner,dis}){
    return(<>
<article style={style}>
    <h2>{titre}</h2>
    <p>{niveau}</p>
    <p>{places}</p>
    <button onClick={()=>selectionner(id)} disabled={dis}>S’inscrire</button>
</article>

</>)

}