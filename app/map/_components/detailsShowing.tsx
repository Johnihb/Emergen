'use client'

import React, { useState } from 'react'
import {
  ChevronDown,
  Clock,
  Globe,
  Hospital,
  Loader2,
  MapPin,
  Navigation,
  Phone,
  Pill,
  Stethoscope,
} from 'lucide-react'
import { Place } from '../map-client'
import useUserStore from '@/store/userStore'

function CategoryIcon({ category }: { category?: string }) {
  const value = category?.toLowerCase() ?? ''
  if (value.includes('hospital')) return <Hospital size={18} aria-hidden="true" />
  if (value.includes('clinic')) return <Stethoscope size={18} aria-hidden="true" />
  if (value.includes('pharm')) return <Pill size={18} aria-hidden="true" />
  return <MapPin size={18} aria-hidden="true" />
}

function isProvided(value?: string) {
  return Boolean(value && value !== 'Not Provided.' && value !== 'Not provided.')
}

function EmergencyServiceCard({
  service,
  isSelected,
  onSelect,
}: {
  service: Place
  isSelected: boolean
  onSelect: (service: Place) => void
}) {
  const setUserDestination = useUserStore((state) => state.setUserDestination)
  const [isExpanded, setIsExpanded] = useState(false)

  const isEmergency = service.emergency === 'yes'
  const hasPhone = isProvided(service.phoneNumber)
  const hasWebsite = isProvided(service.website)
  const hasHours = isProvided(service.opening_hours)

  function getDirections() {
    setUserDestination([parseFloat(service.lat), parseFloat(service.lon)])
    onSelect(service)
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <article className="place" data-selected={isSelected}>
      <button
        className="place-head"
        type="button"
        onClick={() => setIsExpanded((value) => !value)}
        aria-expanded={isExpanded}
      >
        <span className="place-icon" aria-hidden="true">
          <CategoryIcon category={service.serviceCategory} />
        </span>
        <span className="place-copy">
          <span className="place-name">{service.name || 'Unnamed place'}</span>
          <span className="place-meta">
            {service.serviceCategory || 'Emergency service'}
            {isEmergency ? ' · Emergency' : ''}
            {hasPhone ? ' · Phone' : ''}
          </span>
        </span>
        <ChevronDown
          className={`place-chevron${isExpanded ? ' is-open' : ''}`}
          size={17}
          aria-hidden="true"
        />
      </button>

      {isExpanded && (
        <div className="place-body">
          <div className="place-actions">
            {hasPhone ? (
              <a className="app-button app-button--small" href={`tel:${service.phoneNumber}`}>
                <Phone size={15} aria-hidden="true" />
                Call
              </a>
            ) : (
              <span className="app-button app-button--small" aria-disabled="true">
                <Phone size={15} aria-hidden="true" />
                No phone
              </span>
            )}
            <button
              className="app-button app-button--quiet app-button--small"
              type="button"
              onClick={getDirections}
            >
              <Navigation size={15} aria-hidden="true" />
              Directions
            </button>
          </div>

          <dl className="place-facts">
            <div className="place-fact">
              <dt>
                <Clock size={14} aria-hidden="true" />
                Hours
              </dt>
              <dd>{hasHours ? service.opening_hours : 'Not listed'}</dd>
            </div>
            {hasPhone && (
              <div className="place-fact">
                <dt>
                  <Phone size={14} aria-hidden="true" />
                  Phone
                </dt>
                <dd>{service.phoneNumber}</dd>
              </div>
            )}
            {hasWebsite && (
              <div className="place-fact">
                <dt>
                  <Globe size={14} aria-hidden="true" />
                  Website
                </dt>
                <dd>
                  <a
                    href={
                      service.website?.startsWith('http://') || service.website?.startsWith('https://')
                        ? service.website
                        : `https://${service.website}`
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {service.website}
                  </a>
                </dd>
              </div>
            )}
            <div className="place-fact">
              <dt>
                <MapPin size={14} aria-hidden="true" />
                Coordinates
              </dt>
              <dd className="place-coords">
                {service.lat}, {service.lon}
              </dd>
            </div>
          </dl>
        </div>
      )}
    </article>
  )
}

export default function Details({ services, isLoading }: { services: Place[]; isLoading: boolean }) {
  const [selectedService, setSelectedService] = useState<Place | null>(null)

  const sortedServices = [...services].sort((a, b) => {
    if (selectedService?.id === a.id) return -1
    if (selectedService?.id === b.id) return 1

    const aHasPhone = a.phoneNumber !== 'Not Provided.' ? 1 : 0
    const bHasPhone = b.phoneNumber !== 'Not Provided.' ? 1 : 0
    if (aHasPhone !== bHasPhone) return bHasPhone - aHasPhone

    const aIsEmergency = a.emergency === 'yes' ? 1 : 0
    const bIsEmergency = b.emergency === 'yes' ? 1 : 0
    return bIsEmergency - aIsEmergency
  })

  return (
    <section className="app-panel map-results-panel" aria-labelledby="nearby-title" aria-busy={isLoading}>
      <div className="app-panel-head">
        <h2 className="app-panel-title" id="nearby-title">
          Nearby places
        </h2>
        <span className="map-count">{services.length}</span>
      </div>

      {services.length > 0 ? (
        <div className="map-results-list">
          {sortedServices.map((service) => (
            <EmergencyServiceCard
              key={service.id}
              service={service}
              isSelected={selectedService?.id === service.id}
              onSelect={setSelectedService}
            />
          ))}
        </div>
      ) : isLoading ? (
        <div className="map-empty" role="status">
          <Loader2 className="spin" size={22} aria-hidden="true" />
          <h3 className="app-empty-title">Searching nearby…</h3>
          <p>Checking OpenStreetMap. This can take a moment on a slow connection.</p>
        </div>
      ) : (
        <div className="map-empty">
          <MapPin size={22} aria-hidden="true" />
          <h3 className="app-empty-title">Nothing here yet.</h3>
          <p>
            Choose hospitals, clinics, or pharmacies above. Results come from OpenStreetMap and
            appear on the map as you search.
          </p>
        </div>
      )}
    </section>
  )
}
