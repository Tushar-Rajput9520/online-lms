"use client"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AddNewCourseDialog } from './AddNewCourseDialog';




// ✅ FIX: corrected import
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
} from "@/components/ui/sidebar"
import {
  LayoutDashboard,
  Book,
  Compass,
  PencilRulerIcon,
  WalletCards,
  UserCircle2Icon,
} from "lucide-react"
import { usePathname } from "next/navigation"

const SidebarOptions = [
  { title: "Dashboard", icon: LayoutDashboard, path: "/workspace" },
  { title: "My Learning", icon: Book, path: "/workspace/my-courses" },
  { title: "Explore Courses", icon: Compass, path: "/workspace/explore" },
  { title: "AI Tools", icon: PencilRulerIcon, path: "/workspace/ai-tools" },
  { title: "Billing", icon: WalletCards, path: "/workspace/billing" },
  { title: "Profile", icon: UserCircle2Icon, path: "/workspace/profile" },
]

export function AppSidebar() {
  const path = usePathname()

  return (
    <Sidebar className="overflow-y-auto overflow-x-hidden">
      <SidebarHeader className="p-4">
        <Image src="/logo.svg" alt="logo" width={120} height={40} />
      </SidebarHeader>

      <SidebarContent className="overflow-x-hidden">
        <SidebarGroup>
          <AddNewCourseDialog>
            <Button>Create New Course</Button>
          </AddNewCourseDialog>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {SidebarOptions.map((item, index) => (
                <SidebarMenuItem key={index}>
                  <SidebarMenuButton asChild className="p-5">
                    <Link
                      href={item.path}
                      className={`text-[17px] flex gap-2 items-center rounded-md px-3 py-2 transition ${
                        path.startsWith(item.path) ? "text-primary bg-purple-50" : "text-gray-700"
                      }`}
                    >
                      <item.icon className="h-6 w-6" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter />
    </Sidebar>
  )
}
