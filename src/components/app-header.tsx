import { BellIcon, MessageCircleIcon, UserIcon } from 'lucide-react'
import { SidebarTrigger } from './ui/sidebar'
import { Button } from './ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip'
import { SearchArea } from './header-search'

export function AppHeader() {
  return (
    <header className="py-4 max-sm:px-0 sm:px-4 flex items-center justify-between shadow-sm">
      <SidebarTrigger className="sm:hidden px-4" />
      <div className="hidden sm:block" />
      <SearchArea />
      <NotificationArea />
    </header>
  )
}

const notifications = [
  {
    id: 'friends',
    icon: UserIcon,
    title: 'Friends',
  },
  {
    id: 'messages',
    icon: MessageCircleIcon,
    title: 'Messages',
  },
  {
    id: 'notifications',
    icon: BellIcon,
    title: 'Notifications',
  },
]

function NotificationArea() {
  return (
    <div className="max-sm:pr-4 flex items-center gap-2">
      {notifications.map((notif, index) => (
        <Tooltip>
          <TooltipTrigger key={`item-${notif.id}-id-${index}`} asChild>
            <Button variant="ghost" size="icon">
              <notif.icon />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>{notif.title}</p>
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  )
}
