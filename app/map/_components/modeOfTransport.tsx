import useUserStore from '@/store/userStore'

const labels: Record<string, string> = {
  driving: 'Driving',
  foot: 'Walking',
  cycling: 'Cycling',
}

export default function ModeOfTransport() {
  const modes = useUserStore((state) => state.modeOfTransports)
  const mode = useUserStore((state) => state.userModeOfTransport)
  const setMode = useUserStore((state) => state.setUserModeOfTransport)

  return (
    <select
      className="map-select"
      aria-label="Travel mode"
      value={mode}
      onChange={(event) => {
        if (event.target.value) setMode(event.target.value)
      }}
    >
      {modes.map((option) => (
        <option value={option} key={option}>
          {labels[option] ?? option}
        </option>
      ))}
    </select>
  )
}
