import { AppAside } from '@/components/shared/app-aside'
import { SignedIn, SignedOut } from '@/components/shared/authed'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_main/')({ component: Home })

function Home() {
  return (
    <div className="flex">
      <div className="flex-1 p-4">
        <h1 className="text-2xl uppercase">hey</h1>
        <SignedIn>
          <p>This is signed in</p>
        </SignedIn>
        <SignedOut>
          <p className="text-3xl">This is signed OUT</p>
        </SignedOut>
      </div>
      <AppAside>ASIDE</AppAside>
    </div>
  )
}
