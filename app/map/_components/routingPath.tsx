import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet-routing-machine'
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css'
import { useMap } from 'react-leaflet'
import useUserStore from '@/store/userStore'
import routingMachineStyle from '../_lib/routingMachineStyle'

// Re-request a route only after the user has moved far enough for the new
// request to change the route meaningfully.
const ROUTE_START_UPDATE_DISTANCE_M = 75

type LatLngTuple = [number, number]

const isDestinationSet = (
  destination: [number | null, number | null],
): destination is LatLngTuple => destination[0] != null && destination[1] != null

const distanceInMeters = (from: LatLngTuple, to: LatLngTuple) => {
  const earthRadius = 6371000
  const toRadians = (degrees: number) => (degrees * Math.PI) / 180
  const lat1 = toRadians(from[0])
  const lat2 = toRadians(to[0])
  const deltaLat = lat2 - lat1
  const deltaLng = toRadians(to[1] - from[1])

  const a =
    Math.sin(deltaLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(deltaLng / 2) ** 2

  return 2 * earthRadius * Math.asin(Math.sqrt(a))
}

type PendingRouteRequest = { abort?: () => void }

type RoutingControlInternals = {
  _pendingRequest?: PendingRouteRequest | null
  _requestCount?: number
}

// Leaflet Routing Machine's onRemove does not abort an in-flight request, so a
// late response could otherwise update a control that has already been removed.
const cancelPendingRouteRequest = (control: L.Routing.Control) => {
  const internals = control as unknown as RoutingControlInternals

  // Make the route() callback ignore the response even if abort() is a no-op.
  if (typeof internals._requestCount === 'number') {
    internals._requestCount += 1
  }

  try {
    internals._pendingRequest?.abort?.()
  } catch {
    // The request may have already completed; nothing to do.
  }

  internals._pendingRequest = null
}

const RoutingPath = () => {
  const map: L.Map = useMap()
  const userModeOfTransport = useUserStore((state) => state.userModeOfTransport)
  const userDestination = useUserStore((state) => state.userDestination)
  const RoutingMachineRef = useRef<L.Routing.Control | null>(null)
  const lastRouteStartRef = useRef<LatLngTuple | null>(null)
  const containerRef = useRef<HTMLElement | null>(null)
  const [, setIsExpanded] = useState(true)
  const isExpandedRef = useRef(true) // persistent source of truth across effect re-runs
  const touchStartYRef = useRef(0)
  const touchStartTimeRef = useRef(0)
  const mapPaddingAppliedRef = useRef(false)

  // Create the routing control only when the route changes (destination or
  // travel mode). GPS updates are applied below by moving the start waypoint.
  useEffect(() => {
    const timers: number[] = []

    const schedule = (callback: () => void, delay: number) => {
      const timerId = window.setTimeout(() => {
        const index = timers.indexOf(timerId)
        if (index !== -1) timers.splice(index, 1)
        callback()
      }, delay)

      timers.push(timerId)
    }

    if (!map || !isDestinationSet(userDestination)) return

    const start = useUserStore.getState().userLocation
    if (!start) return

    const routeStart: LatLngTuple = [start[0], start[1]]
    lastRouteStartRef.current = routeStart

    // Create routing control
    const routingControl = L.Routing.control({
      waypoints: [
        L.latLng(routeStart[0], routeStart[1]),
        L.latLng(userDestination[0], userDestination[1]),
      ],
      routeWhileDragging: false,
      addWaypoints: false,
      fitSelectedRoutes: true,
      draggableWaypoints: false,
      showAlternatives: true,
      altLineOptions: {
        styles: [
          {
            color: '#c9bda9',
            opacity: 0.5,
            weight: 5,
          },
        ],
      } as L.Routing.LineOptions,
      lineOptions: {
        styles: [
          {
            color: '#d9552b',
            opacity: 0.9,
            weight: 6,
          },
        ],
        extendToWaypoints: true,
        missingRouteTolerance: 0,
      } as L.Routing.LineOptions,
      router: L.Routing.osrmv1({
        serviceUrl:
          process.env.NEXT_PUBLIC_OSRM_SERVICE_URL ||
          'https://router.project-osrm.org/route/v1',
        profile: process.env.NEXT_PUBLIC_OSRM_SERVICE_URL ? userModeOfTransport : 'driving',
      }),
      collapsible: false,
      containerClassName: 'route-panel',
    } as L.Routing.RoutingControlOptions & { draggableWaypoints: boolean })

    // Fit the map once for the initial route. Later GPS-driven route updates
    // must not keep moving the viewport while the user is travelling.
    let initialFitDone = false
    routingControl.on('routeselected', () => {
      if (initialFitDone) return
      initialFitDone = true
      ;(routingControl.options as L.Routing.RoutingControlOptions).fitSelectedRoutes = false
    })

    RoutingMachineRef.current = routingControl
    routingControl.addTo(map)

    // Inject styles
    injectStyles()

    // Wait for DOM
    schedule(() => {
      const container = routingControl.getContainer() as HTMLElement | null
      if (!container) return

      // Keep the route sheet inside the map frame instead of floating over the page.
      const mapFrame = document.querySelector('.map-frame') as HTMLElement | null
      if (mapFrame && container.parentElement !== mapFrame) {
        mapFrame.appendChild(container)
      }

      containerRef.current = container

      // ✅ Reapply collapsed state immediately before any UI is built
      if (!isExpandedRef.current) {
        container.classList.add('collapsed')
      }

      // Create custom UI
      const header = document.createElement('div')
      header.className = 'route-header'
      header.innerHTML = `
        <div class="route-title">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
          <span>Route Details</span>
        </div>
        <button class="route-toggle" type="button" aria-expanded="${isExpandedRef.current}" aria-label="${isExpandedRef.current ? 'Minimize panel' : 'Expand panel'}">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            ${
              isExpandedRef.current
                ? '<path d="M19 12H5M12 19l-7-7 7-7"></path>'
                : '<circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor" transform="translate(-6 0)"/><circle cx="12" cy="12" r="1" fill="currentColor" transform="translate(6 0)"/>'
            }
          </svg>
        </button>
      `

      const contentWrapper = document.createElement('div')
      contentWrapper.className = 'route-content'

      // Move all existing content
      while (container.firstChild) {
        contentWrapper.appendChild(container.firstChild)
      }

      container.appendChild(header)
      container.appendChild(contentWrapper)

      const applyMapPadding = () => {
        if (window.innerWidth > 768 || mapPaddingAppliedRef.current) return

        const panelHeight = container.offsetHeight || 240
        map.fitBounds(map.getBounds(), {
          paddingBottomRight: [0, panelHeight + 20],
          paddingTopLeft: [0, 80],
          animate: true,
          duration: 0.5,
        })
        mapPaddingAppliedRef.current = true
      }

      // Apply map padding after panel is rendered (mobile only)
      // Only apply if panel is expanded
      if (window.innerWidth <= 768 && isExpandedRef.current) {
        schedule(applyMapPadding, 200)
      }

      const toggleBtn = header.querySelector('.route-toggle') as HTMLElement

      const togglePanel = (e?: Event) => {
        if (e) {
          e.stopPropagation()
        }

        const isCurrentlyCollapsed = container.classList.contains('collapsed')

        if (isCurrentlyCollapsed) {
          // Expand
          container.classList.remove('collapsed')
          isExpandedRef.current = true // ✅ update ref
          setIsExpanded(true)

          if (window.innerWidth <= 768) {
            schedule(() => {
              const panelHeight = container.offsetHeight || 240
              map.fitBounds(map.getBounds(), {
                paddingBottomRight: [0, panelHeight + 20],
                paddingTopLeft: [0, 80],
                animate: true,
                duration: 0.3,
              })
            }, 100)
          }

          if (toggleBtn) {
            const icon = toggleBtn.querySelector('svg')
            if (icon) {
              icon.innerHTML = '<path d="M19 12H5M12 19l-7-7 7-7"></path>'
              toggleBtn.setAttribute('aria-label', 'Minimize panel')
              toggleBtn.setAttribute('aria-expanded', 'true')
            }
          }
        } else {
          // Collapse
          container.classList.add('collapsed')
          isExpandedRef.current = false // ✅ update ref
          setIsExpanded(false)

          if (window.innerWidth <= 768) {
            mapPaddingAppliedRef.current = false // ✅ reset so padding can be reapplied on expand
            map.fitBounds(map.getBounds(), {
              paddingBottomRight: [0, 80],
              paddingTopLeft: [0, 80],
              animate: true,
              duration: 0.3,
            })
          }

          if (toggleBtn) {
            const icon = toggleBtn.querySelector('svg')
            if (icon) {
              icon.innerHTML =
                '<circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor" transform="translate(-6 0)"/><circle cx="12" cy="12" r="1" fill="currentColor" transform="translate(6 0)"/>'
              toggleBtn.setAttribute('aria-label', 'Expand panel')
              toggleBtn.setAttribute('aria-expanded', 'false')
            }
          }
        }
      }

      toggleBtn?.addEventListener('click', togglePanel)

      const handleContainerClick = (e: MouseEvent) => {
        if (container.classList.contains('collapsed')) {
          togglePanel(e)
        }
      }
      container.addEventListener('click', handleContainerClick)

      // Mobile swipe
      if (window.innerWidth <= 768) {
        header.addEventListener(
          'touchstart',
          (e) => {
            touchStartYRef.current = e.touches[0].clientY
            touchStartTimeRef.current = Date.now()
            header.style.cursor = 'grabbing'
          },
          { passive: true },
        )

        header.addEventListener(
          'touchmove',
          (e) => {
            const deltaY = e.touches[0].clientY - touchStartYRef.current
            if (Math.abs(deltaY) > 10) {
              e.preventDefault()
            }
          },
          { passive: false },
        )

        header.addEventListener(
          'touchend',
          (e) => {
            const deltaY = e.changedTouches[0].clientY - touchStartYRef.current
            const deltaTime = Date.now() - touchStartTimeRef.current
            const velocity = Math.abs(deltaY) / deltaTime

            header.style.cursor = 'grab'

            // Swipe down to collapse
            if (deltaY > 60 || (deltaY > 30 && velocity > 0.5)) {
              if (!container.classList.contains('collapsed')) {
                container.classList.add('collapsed')
                isExpandedRef.current = false // ✅ update ref
                setIsExpanded(false)
                mapPaddingAppliedRef.current = false // ✅ reset padding flag

                map.fitBounds(map.getBounds(), {
                  paddingBottomRight: [0, 80],
                  paddingTopLeft: [0, 80],
                  animate: true,
                  duration: 0.3,
                })
              }
            }
            // Swipe up to expand
            else if (deltaY < -60 || (deltaY < -30 && velocity > 0.5)) {
              if (container.classList.contains('collapsed')) {
                container.classList.remove('collapsed')
                isExpandedRef.current = true // ✅ update ref
                setIsExpanded(true)

                const panelHeight = container.offsetHeight || 240
                map.fitBounds(map.getBounds(), {
                  paddingBottomRight: [0, panelHeight + 20],
                  paddingTopLeft: [0, 80],
                  animate: true,
                  duration: 0.3,
                })
              }
            }
          },
          { passive: true },
        )
      }

      // Clean up duplicate route names
      schedule(() => {
        const altElements = container.querySelectorAll('.leaflet-routing-alt')
        altElements.forEach((alt) => {
          const spans = alt.querySelectorAll('span')
          if (spans.length > 1) {
            for (let i = 1; i < spans.length; i++) {
              spans[i].remove()
            }
          }
        })
      }, 100)
    }, 150)

    return () => {
      // Cancel pending DOM work before the panel/control is removed.
      timers.forEach((timerId) => window.clearTimeout(timerId))
      timers.length = 0

      cancelPendingRouteRequest(routingControl)

      try {
        map.removeControl(routingControl)
      } catch (error) {
        console.error('Cleanup error:', error)
      }

      if (RoutingMachineRef.current === routingControl) {
        RoutingMachineRef.current = null
      }
      lastRouteStartRef.current = null

      // Reset map padding on cleanup
      if (mapPaddingAppliedRef.current) {
        map.fitBounds(map.getBounds(), {
          padding: [0, 0],
          animate: false,
        })
        mapPaddingAppliedRef.current = false
      }

      containerRef.current = null
    }
  }, [map, userDestination, userModeOfTransport])

  // GPS ticks only move the start waypoint, and only after a meaningful move.
  useEffect(() => {
    const unsubscribe = useUserStore.subscribe((state, previousState) => {
      if (state.userLocation === previousState.userLocation) return

      const control = RoutingMachineRef.current
      const lastRouteStart = lastRouteStartRef.current
      if (!control || !lastRouteStart) return

      const nextStart = state.userLocation
      if (!nextStart) return
      if (distanceInMeters(lastRouteStart, nextStart) < ROUTE_START_UPDATE_DISTANCE_M) return

      const destination = control.getWaypoints()[1]?.latLng
      if (!destination) return

      lastRouteStartRef.current = [nextStart[0], nextStart[1]]
      control.setWaypoints([L.latLng(nextStart[0], nextStart[1]), destination])
    })

    return unsubscribe
  }, [])

  return null
}

const injectStyles = () => {
  if (document.getElementById('route-panel-styles')) return

  const style = document.createElement('style')
  style.id = 'route-panel-styles'
  style.textContent = routingMachineStyle
  document.head.appendChild(style)
}

export default RoutingPath
