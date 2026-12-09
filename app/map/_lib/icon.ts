import L from'leaflet'

// Served from /public so markers do not wait on a third-party CDN on slow networks.
const shadowUrl = '/leaflet/marker-shadow.png'

export const defaultIcon =  L.icon({
  iconUrl: '/leaflet/marker-icon-grey.png',
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
})

export const greenIcon = L.icon({
  iconUrl: '/leaflet/marker-icon-green.png',
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
})


export const redIcon = L.icon({
  iconUrl: '/leaflet/marker-icon-red.png',
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
})


export const blueIcon = L.icon({
  iconUrl: '/leaflet/marker-icon-blue.png',
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
})
