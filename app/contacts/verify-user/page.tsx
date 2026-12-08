import VerifyCode from '@/components/contact/codeVerification'
import { auth } from '@/lib/auth';
import { userStatus } from '@/lib/user';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import React from 'react'
import AppShell from '@/components/emergen/app-shell';

const page = async () => {
  const session = await auth.api.getSession({
    headers: await headers()
  })

  if (!session) {
    return redirect('/')
  }

  const user = await userStatus();
  const phoneNumber = user?.phoneNumber || '';

  return (
    <AppShell session={session}>
      <VerifyCode phoneNumber={phoneNumber} />
    </AppShell>
  )
}

export default page
