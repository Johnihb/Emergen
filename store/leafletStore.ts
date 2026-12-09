import { Place } from '@/app/map/map-client'
import { servicesNearUser } from '@/lib/action/map'
import {create} from 'zustand'
import useUserStore from './userStore'

type ServiceCache = {
  places: Place[]
  radius: number
  location: [number, number]
}

// Roughly one kilometre. Cached results are only reused while the user is still in the same area.
const isNearby = (a: [number, number], b: [number, number]) =>
  Math.abs(a[0] - b[0]) < 0.01 && Math.abs(a[1] - b[1]) < 0.01

interface MapState{
  availableServices:string[],//service that we can provide
  selectedService:string
  servicesDetails:Place[] |null//responses
  servicesByService:Record<string, ServiceCache>//last response per service
  isLoading:boolean
  setService:(service:string)=>void//to update and mutate the value of selected service
  updateServicesDetails:(loadMore?:boolean)=>Promise<void>//!used for both intial load and load more logic
  currentRadius:number|null//response from servicenearUser
  canLoadMore:boolean
}

// Only the newest request may write results, so a slow older request cannot overwrite a newer selection.
let latestRequest = 0

const useLeafletStore = create<MapState>((set,get)=>({
  
  availableServices:['hospital','clinic', 'pharmacy'],
  selectedService: '',
  servicesDetails: [],
  servicesByService: {},
  isLoading: false,
  setService:(service:string)=>{
    const location = useUserStore.getState().userLocation
    const cached = get().servicesByService[service]
    const usable = cached && isNearby(cached.location, location) ? cached : undefined
    const first = usable?.places[0]
    if (first) {
      useUserStore.getState().setUserDestination([parseFloat(first.lat), parseFloat(first.lon)])
    }
    // Any request still running belongs to the previous service, so ignore it.
    latestRequest += 1
    set({
      selectedService:service,
      servicesDetails:usable?.places ?? null,
      currentRadius:usable?.radius ?? null,
      canLoadMore:usable ? usable.radius <= 5000 : true,
      isLoading:false,
    })
  },
  currentRadius:null,
  canLoadMore:true,

  updateServicesDetails:async(loadMore=false)=>{
    const service = get().selectedService
    const userLocation = useUserStore.getState().userLocation
    if (!service || !userLocation) return
    const cached = get().servicesByService[service]
    if (!loadMore && cached && isNearby(cached.location, userLocation)) return

    const request = ++latestRequest
    set({ isLoading: true })

    try {
      const availableServicesNearUser = await servicesNearUser(service, userLocation, get().currentRadius)
      if (request !== latestRequest) return

      if("error" in availableServicesNearUser){
        // Do not cache failures: a timed-out search must be retryable by selecting the service again.
        set({
          servicesDetails:null,
          currentRadius:availableServicesNearUser.currentRadius ?? get().currentRadius,
          canLoadMore:false,
        })
        return
      }

      if(availableServicesNearUser.place.length === 0){
        set({ servicesDetails:null })
        return
      }

      set((state)=>({
        servicesDetails:availableServicesNearUser.place,
        currentRadius:availableServicesNearUser.currentRadius,
        canLoadMore:availableServicesNearUser.currentRadius <= 5000,
        servicesByService:{...state.servicesByService,[service]:{
          places:availableServicesNearUser.place,
          radius:availableServicesNearUser.currentRadius,
          location:userLocation,
        }},
      }))

      useUserStore.getState().setUserDestination([
        parseFloat(availableServicesNearUser.place[0].lat),
        parseFloat(availableServicesNearUser.place[0].lon)
      ])
    } catch {
      if (request !== latestRequest) return
      console.warn("Internal Server Error")
      set({ servicesDetails: null })
    } finally {
      if (request === latestRequest) set({ isLoading: false })
    }
  },

}
))

export default useLeafletStore
