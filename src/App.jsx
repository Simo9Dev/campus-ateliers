import CarteAtelier from "./componets/CarteAtelier";
import Entete from "./componets/Entete";
import PiedDePage from "./componets/PiedDePage";
import { ateliers } from "./data/ateliers";
export default function App(){
  return(
  <>
  <CarteAtelier titre= {ateliers[0].titre} niveau={ateliers[0].niveau} places= {ateliers[0].places} />
  <Entete></Entete>
  </>
  )
}