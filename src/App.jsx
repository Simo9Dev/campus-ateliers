import CarteAtelier from "./componets/CarteAtelier";
import Entete from "./componets/Entete";
import PiedDePage from "./componets/PiedDePage";
import { ateliers } from "./data/ateliers";
export default function App(){
  var nombreAteliers =  ateliers.length 
  return(
    
  <>

    <Entete></Entete>
    <div className="art">
  {ateliers.map((e)=>
  ( <CarteAtelier key = {e.id} titre={e.titre} niveau={e.niveau} places={e.places}/> )
  )}
</div>
<p>Nombre de Ateliers :{nombreAteliers}</p>
  </>
  
  )
}