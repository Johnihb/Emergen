import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import AppShell from '@/components/emergen/app-shell'
import NotificationContent from '@/components/notification/NotificationContent'

export default async function NotificationPage() {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session) return redirect('/')

  return (
    <AppShell session={session}>
      <NotificationContent />
    </AppShell>
  )
}
