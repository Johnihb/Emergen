import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import AppShell from '@/components/emergen/app-shell'
import MapView from './map-view'

export default async function MapPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session) {
    return redirect('/')
  }

  return (
    <AppShell session={session}>
      <MapView />
    </AppShell>
  )
}
