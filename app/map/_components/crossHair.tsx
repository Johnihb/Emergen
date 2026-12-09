import useUserStore from "@/store/userStore"
import { LocateFixed } from "lucide-react"
import { useMap } from "react-leaflet"

const CrossHair = ()=>{

  const map = useMap()

  const userPosition = useUserStore((state)=> state.userLocation)
  if(!userPosition){
    return 
  }

  const handleClick=()=>{
    map.flyTo(userPosition,18,{
      animate:true,
      duration:5
    })
  }
  return <button className="map-locate" type="button" onClick={handleClick} aria-label="Center on my location">
  <LocateFixed size={17} aria-hidden="true" />
  </button>
}

export default CrossHair