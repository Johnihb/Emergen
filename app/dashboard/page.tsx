
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import React from 'react'
import { userCloseOne, userStatus } from '@/lib/user'
import DashboardContent from '@/components/dashboard/DashboardContent'
import AppShell from '@/components/emergen/app-shell'

const page = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session) return redirect('/')

  const user = await userStatus()
  const closeOneData = await userCloseOne()
  const firstName = session.user.name?.trim().split(/\s+/)[0] || 'there'

  return (
    <AppShell session={session}>
      <DashboardContent user={user} closeOneData={closeOneData} username={firstName} />
    </AppShell>
  )
}

export default page
