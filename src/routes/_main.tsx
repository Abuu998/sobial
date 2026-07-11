import { AppHeader } from '@/components/app-header'
import { MainSidebar } from '@/components/main-sidebar'
import { SidebarProvider } from '@/components/ui/sidebar'
import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/_main')({
  component: MainLayout,
})

function MainLayout() {
  return (
    <SidebarProvider>
      <MainSidebar />
      <main className="w-full flex flex-col">
        <AppHeader />
        <div className="">
          <Outlet />
        </div>
      </main>
    </SidebarProvider>
  )
}
