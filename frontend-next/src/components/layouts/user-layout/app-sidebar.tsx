import * as React from "react"

import { NavMain } from "@/src/components/layouts/user-layout/nav-main"
import { NavAdmin } from "@/src/components/layouts/user-layout/nav-admin"
import { NavUser } from "@/src/components/layouts/user-layout/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenuButton,
  SidebarRail,
} from "@/src/components/ui/sidebar"
import { Avatar, AvatarFallback } from "@/src/components/ui/avatar"

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenuButton size="lg">
          <Avatar className="">
            <AvatarFallback>PFA</AvatarFallback>
          </Avatar>
          <div className="text-lg">Personal Finance App</div>
        </SidebarMenuButton>
      </SidebarHeader>
      <SidebarContent>
        <NavMain />
        <NavAdmin />
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
