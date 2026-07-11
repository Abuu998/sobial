import { authClient } from '@/lib/auth-client'

export function SignedIn({ children }: { children: React.ReactNode }) {
  const { data: session } = authClient.useSession()

  if (!session) return null

  return <>{children}</>
}

export function SignedOut({ children }: { children: React.ReactNode }) {
  const { data: session } = authClient.useSession()

  if (session) return null

  return <>{children}</>
}
