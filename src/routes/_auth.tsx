import { getSession } from '@/server/auth.functions'
import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth')({
  beforeLoad: async () => {
    const session = await getSession()

    if (session) {
      throw redirect({
        to: '/',
      })
    }
  },
  component: () => (
    <main className="flex min-h-screen px-4 py-16 items-center justify-center">
      <Outlet />
    </main>
  ),
})
