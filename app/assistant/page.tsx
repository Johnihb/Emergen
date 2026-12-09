import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import AppShell from '@/components/emergen/app-shell'
import AssistantPage from './Assistant'

export default async function Assistant() {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session) return redirect('/')

  return (
    <AppShell session={session}>
      <AssistantPage />
    </AppShell>
  )
}
