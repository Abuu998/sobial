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
    <main className="grid grid-cols-2 min-h-screen px-4 divide-x divide-border">
      <div className="flex flex-col justify-center items-center h-full">
        <div className="space-y-5 max-w-sm mx-auto justify-self-end">
          <h1 className="text-4xl font-bold">Sobial</h1>
          <p className="text-balance">
            Connect with friends and the world around you on Sobial.
          </p>
        </div>
      </div>
      <div className="flex h-full">
        <Outlet />
      </div>
    </main>
  ),
})
