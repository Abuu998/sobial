import {
  BookmarkIcon,
  BriefcaseBusinessIcon,
  Calendar1Icon,
  ChevronsUpDownIcon,
  CircleQuestionMarkIcon,
  GraduationCapIcon,
  LogOutIcon,
  MessageCircleIcon,
  RssIcon,
  SettingsIcon,
  UserIcon,
  UsersIcon,
  VideoIcon,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from './ui/sidebar'
import { Link } from '@tanstack/react-router'
import { LogoIcon } from './logo'
import { APPLICATION_NAME } from '@/constants'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { user } from '@/data.mock'
import { getNameInitials } from '@/lib/utils'

interface MainMenuItem {
  title: string
  href: string
  icon: LucideIcon
}

const sidebarData: { main: MainMenuItem[] } = {
  main: [
    {
      title: 'Feed',
      href: '#',
      icon: RssIcon,
    },
    {
      title: 'Chats',
      href: '#',
      icon: MessageCircleIcon,
    },
    {
      title: 'Videos',
      href: '#',
      icon: VideoIcon,
    },
    {
      title: 'Groups',
      href: '#',
      icon: UsersIcon,
    },
    {
      title: 'Bookmarks',
      href: '#',
      icon: BookmarkIcon,
    },
    {
      title: 'Questions',
      href: '#',
      icon: CircleQuestionMarkIcon,
    },
    {
      title: 'Jobs',
      href: '#',
      icon: BriefcaseBusinessIcon,
    },
    {
      title: 'Events',
      href: '#',
      icon: Calendar1Icon,
    },
    {
      title: 'Courses',
      href: '#',
      icon: GraduationCapIcon,
    },
  ],
}

export function MainSidebar() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem className="">
            <SidebarMenuButton className="size-full">
              <LogoIcon className="size-12" />
              <span className="text-3xl tracking-wider font-semibold">
                {APPLICATION_NAME}
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <MainMenu items={sidebarData.main} />
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarGroup>
          <SidebarUser />
        </SidebarGroup>
      </SidebarFooter>
    </Sidebar>
  )
}

function MainMenu({ items }: { items: MainMenuItem[] }) {
  return (
    <SidebarMenu>
      {items.map((item) => (
        <SidebarMenuItem key={item.title}>
          <SidebarMenuButton asChild>
            <Link to={item.href}>
              <item.icon />
              {item.title}
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  )
}

function SidebarUser() {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton className="size-full flex items-center justify-between ring ring-border cursor-pointer">
              <div className="flex items-center gap-2">
                <Avatar size="lg">
                  <AvatarImage src={user.image || ''} />
                  <AvatarFallback className="uppercase">
                    {getNameInitials(user.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="grid">
                  <span className="truncate">{user.name}</span>
                  <span className="text-muted-foreground">
                    @{user.username}
                  </span>
                </div>
              </div>
              <ChevronsUpDownIcon />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <Avatar size="lg">
                  <AvatarImage src={user.image || ''} />
                  <AvatarFallback className="uppercase">
                    {getNameInitials(user.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="grid">
                  <span className="truncate">{user.name}</span>
                  <span className="text-muted-foreground">
                    @{user.username}
                  </span>
                </div>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <SettingsIcon />
                Settings
              </DropdownMenuItem>
              <DropdownMenuItem>
                <UserIcon />
                Account
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive">
                <LogOutIcon className="text-destructive" />
                Log Out
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
