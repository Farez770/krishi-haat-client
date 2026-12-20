"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaLeaf } from "react-icons/fa6";
import { FiArrowLeft, FiGrid } from "react-icons/fi";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

export default function DashboardSidebar() {
  const pathname = usePathname();
  const isOverviewActive = pathname.startsWith("/dashboard");

  return (
    <Sidebar className="border-r border-green-900/10">
      <SidebarHeader className="border-b border-green-900/10 px-3 py-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-lg px-1 py-0.5 text-lg font-bold tracking-tight text-primary transition hover:bg-green-100/70"
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
            <FaLeaf className="size-4" aria-hidden />
          </span>
          <span>KrishiHaat</span>
        </Link>
      </SidebarHeader>

      <SidebarContent className="px-1 py-2">
        <SidebarGroup className="p-1.5">
          <SidebarGroupLabel className="h-7 px-2.5 text-[11px] font-semibold tracking-[0.14em] text-green-900/55 uppercase">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-0.5">
              <SidebarMenuItem>
                <SidebarMenuButton
                  render={<Link href="/dashboard" />}
                  isActive={isOverviewActive}
                  className="h-9 rounded-lg px-2.5 text-sm font-medium text-green-950/80 data-active:bg-green-100 data-active:text-green-950 hover:bg-green-100 hover:text-green-950 [&_svg]:text-green-700"
                >
                  <FiGrid aria-hidden />
                  <span>Overview</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  render={<Link href="/" />}
                  className="h-9 rounded-lg px-2.5 text-sm font-medium text-green-950/80 hover:bg-green-100 hover:text-green-950 [&_svg]:text-green-700"
                >
                  <FiArrowLeft aria-hidden />
                  <span>Back to Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
