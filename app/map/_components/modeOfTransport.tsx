import useUserStore from '@/store/userStore'

const labels: Record<string, string> = {
  driving: 'Driving',
  foot: 'Walking',
  cycling: 'Cycling',
}

// The public OSRM demo endpoint only serves the driving profile. Walking and
// cycling need a deployment with those profiles enabled.
const profileEndpointConfigured = Boolean(process.env.NEXT_PUBLIC_OSRM_SERVICE_URL)

export default function ModeOfTransport() {
  const modes = useUserStore((state) => state.modeOfTransports)
  const mode = useUserStore((state) => state.userModeOfTransport)
  const setMode = useUserStore((state) => state.setUserModeOfTransport)

  return (
    <select
      className="map-select"
      aria-label="Travel mode"
      title={
        profileEndpointConfigured
          ? undefined
          : 'Walking and cycling directions need a routing server with those profiles enabled.'
      }
      value={mode}
      onChange={(event) => {
        if (event.target.value) setMode(event.target.value)
      }}
    >
      {modes.map((option) => {
        const unavailable = !profileEndpointConfigured && option !== 'driving'

        return (
          <option value={option} key={option} disabled={unavailable}>
            {labels[option] ?? option}
            {unavailable ? ' (unavailable)' : ''}
          </option>
        )
      })}
    </select>
  )
}
