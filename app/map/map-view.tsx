'use client'

import dynamic from 'next/dynamic'
import { Loader2, MapPin } from 'lucide-react'
import SelectServices from './_components/selectServices'
import ModeOfTransport from './_components/modeOfTransport'
import LoadMore from './_components/loadMore'
import Details from './_components/detailsShowing'
import useLeafletStore from '@/store/leafletStore'

const MapClient = dynamic(() => import('./map-client'), {
  ssr: false,
  loading: () => (
    <div className="map-loading">
      <p>Loading the map…</p>
    </div>
  ),
})

const serviceLabels: Record<string, string> = {
  hospital: 'hospitals',
  clinic: 'clinics',
  pharmacy: 'pharmacies',
}

export default function MapView() {
  const services = useLeafletStore((state) => state.servicesDetails)
  const selectedService = useLeafletStore((state) => state.selectedService)
  const isLoading = useLeafletStore((state) => state.isLoading)

  const count = services?.length ?? 0
  const label = selectedService ? serviceLabels[selectedService] ?? selectedService : ''

  return (
    <div className="app-wrap">
      <header className="app-page-head">
        <div>
          <p className="app-eyebrow">Nearby help</p>
          <h1 className="app-title">
            Find help <em>near you.</em>
          </h1>
          <p className="app-lede">
            Hospitals, clinics, and pharmacies from OpenStreetMap. Pick a service, then get walking,
            cycling, or driving directions.
          </p>
        </div>
        <p className="map-status" role="status">
          {isLoading ? (
            <>
              <Loader2 className="spin" size={14} aria-hidden="true" />
              Searching nearby…
            </>
          ) : count > 0 ? (
            `${count} ${label} found`
          ) : selectedService ? (
            'No places in range yet'
          ) : (
            'Choose a service to begin'
          )}
        </p>
      </header>

      <div className="map-toolbar">
        <div className="map-control">
          <span className="map-control-label">Service</span>
          <SelectServices />
        </div>
        <div className="map-control">
          <span className="map-control-label">Travel mode</span>
          <ModeOfTransport />
        </div>
        <div className="map-control map-control--action">
          <LoadMore />
        </div>
      </div>

      <div className="map-layout">
        <div className="map-frame">
          <MapClient />
          <p className="map-hint">
            <MapPin size={13} aria-hidden="true" />
            Your location is only used on this device.
          </p>
        </div>

        <Details services={services ?? []} isLoading={isLoading} />
      </div>
    </div>
  )
}
