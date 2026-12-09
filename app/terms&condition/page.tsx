import PublicShell from '@/components/emergen/public-shell'
import TermsContent from '@/components/legal/TermsContent'

export const metadata = {
  title: 'Terms and conditions — Emergen',
  description:
    'What Emergen does, where it stops, and how your details are handled, in plain language.',
}

export default function TermsAndConditions() {
  return (
    <PublicShell>
      <TermsContent />
    </PublicShell>
  )
}
