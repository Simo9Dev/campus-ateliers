import CarteAtelier from "./componets/CarteAtelier";
import Entete from "./componets/Entete";
import PiedDePage from "./componets/PiedDePage";
import { ateliers } from "./data/ateliers";
import { useState } from "react";
export default function App(){
  const [idSelectionne, setIdSelectionne] = useState(null);
  let nombreAteliers =  ateliers.length 
function annuler(){
  setIdSelectionne(null)
}
function selectionner(ids){
setIdSelectionne(ids)
let nmr =ateliers.find(t=> t.id===ids)
if(nmr.places === 0){
  nmr.dis = true;
}
}

  return(
    
  <>

    <Entete></Entete>

    <div className="art">
  {ateliers.map((e)=>
  (<CarteAtelier style = {{border: e.id== idSelectionne ? "1px solid black":"0px"} } id ={e.id} titre={e.titre} niveau={e.niveau} places={e.places} selectionner={selectionner} dis={e.dis}/>

  )
  )}
</div>
<p>Nombre de Ateliers :{nombreAteliers}</p>

<p>id :{idSelectionne}</p>
<button onClick={annuler}>Annuler</button>
  </>
  
  )
}