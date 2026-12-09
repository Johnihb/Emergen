'use client'

import useLeafletStore from '@/store/leafletStore'
import useUserStore from '@/store/userStore'

const labels: Record<string, string> = {
  hospital: 'Hospitals',
  clinic: 'Clinics',
  pharmacy: 'Pharmacies',
}

export default function SelectServices() {
  const setService = useLeafletStore((state) => state.setService)
  const setServicesDetails = useLeafletStore((state) => state.updateServicesDetails)
  const availableServices = useLeafletStore((state) => state.availableServices)
  const selectedService = useLeafletStore((state) => state.selectedService)
  const userPosition = useUserStore((state) => state.userLocation)

  if (!userPosition) return null

  async function handleChange(value: string) {
    if (!value) return
    setService(value)
    setServicesDetails()
  }

  return (
    <select
      className="map-select"
      aria-label="Type of service"
      value={selectedService}
      onChange={(event) => handleChange(event.target.value)}
    >
      <option value="">Choose a service</option>
      {availableServices.map((service) => (
        <option value={service} key={service}>
          {labels[service] ?? service}
        </option>
      ))}
    </select>
  )
}
