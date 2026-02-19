import { 
  LayoutDashboard, 
  ListTodo, 
  Settings2, 
  Search,
  Settings,
  Layers,
  FileText,
  Users2
} from "lucide-react";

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
  SidebarSeparator,
} from "@/components/ui/sidebar";

const navItems = [
  { title: "Board", icon: LayoutDashboard, url: "/board" },
  { title: "Backlog", icon: ListTodo, url: "/backlog" },
  { title: "Issues", icon: Search, url: "/issues" },
  { title: "Components", icon: Layers, url: "/components" },
];

const secondaryItems = [
  { title: "Pages", icon: FileText, url: "/pages" },
  { title: "People", icon: Users2, url: "/people" },
  { title: "Project settings", icon: Settings2, url: "/project/settings" },
];



function AppSidebar() {
  return (
    <Sidebar className="border-r pt-14"> {/* pt-14 to offset the fixed header */}
      <SidebarHeader className="px-4 py-4">
        <div className="flex items-center gap-3 px-2">
          <div className="flex flex-col">
            <p className="text-sm font-bold">Project Management</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="px-4 font-sans uppercase text-[10px] font-bold tracking-widest text-muted-foreground">
            Planning
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="cursor-pointer">
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="hover:bg-accent px-4 py-5">
                    <a href={item.url} className="flex items-center gap-3">
                      <item.icon className="h-4 w-4 text-slate-500" />
                      <span className="font-sans text-sm font-medium">{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator className="mx-4" />

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {secondaryItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="hover:bg-accent px-4 py-5">
                    <a href={item.url} className="flex items-center gap-3">
                      <item.icon className="h-4 w-4 text-slate-500" />
                      <span className="font-sans text-sm font-medium">{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t">
         <SidebarMenuButton size="sm" className="w-full justify-start gap-3 text-muted-foreground">
            <Settings className="h-4 w-4" />
            <span className="text-sm">Global Settings</span>
         </SidebarMenuButton>
      </SidebarFooter>
    </Sidebar>
  );
}

export default AppSidebar;