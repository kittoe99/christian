import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Home, BookOpen, Users, Bot, PenTool, Library, Cross } from 'lucide-react'

const menuItems = [
  {
    title: "Home",
    url: "#",
    icon: Home,
  },
  {
    title: "Scriptures",
    url: "#",
    icon: BookOpen,
  },
  {
    title: "Connect",
    url: "#",
    icon: Users,
  },
  {
    title: "AI Mode",
    url: "#",
    icon: Bot,
  },
  {
    title: "Journal",
    url: "#",
    icon: PenTool,
  },
  {
    title: "Resources",
    url: "#",
    icon: Library,
  },
]

export function AppSidebar() {
  return (
    <Sidebar className="border-r-0 hidden lg:flex">
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-2 px-2 py-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100">
            <Cross className="h-4 w-4 text-amber-800" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-black">Christian App</span>
            <span className="text-xs text-gray-600">Walk in Faith</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-black/70">Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url} className="text-black hover:text-black">
                      <item.icon className="text-amber-700" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border">
        <div className="px-2 py-2">
          <p className="text-xs text-gray-600 text-center">
            "Trust in the Lord with all your heart" - Proverbs 3:5
          </p>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
