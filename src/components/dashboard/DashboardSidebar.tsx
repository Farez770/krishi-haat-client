"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { IconType } from "react-icons";
import { FaLeaf, FaSeedling } from "react-icons/fa6";
import {
  FiArrowLeft,
  FiCreditCard,
  FiDollarSign,
  FiGrid,
  FiLayers,
  FiPackage,
  FiPlus,
  FiShoppingBag,
  FiUser,
  FiUsers,
} from "react-icons/fi";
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
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export type DashboardRole = "user" | "operator" | "admin";

type DashboardSidebarProps = {
  role: DashboardRole;
  isVerified?: boolean;
};

type NavItem = {
  label: string;
  href?: string;
  icon: IconType;
  disabled?: boolean;
  requiresVerification?: boolean;
};

// Items without an href are pages that do not exist yet, so they render disabled.
const roleNavItems: Record<DashboardRole, NavItem[]> = {
  user: [
    { label: "Overview", href: "/dashboard/user", icon: FiGrid },
    { label: "My Orders", href: "/dashboard/user/orders", icon: FiShoppingBag },
    { label: "Payment History", href: "/dashboard/user/payments", icon: FiCreditCard },
  ],
  operator: [
    { label: "Overview", href: "/dashboard/operator", icon: FiGrid },
    {
      label: "Add Batch",
      href: "/dashboard/operator/add-batch",
      icon: FiPlus,
      requiresVerification: true,
    },
    { label: "My Batches", href: "/dashboard/operator/my-batches", icon: FiPackage },
  ],
  admin: [
    { label: "Overview", href: "/dashboard/admin", icon: FiGrid },
    { label: "Manage Crops", href: "/dashboard/admin/crops", icon: FaSeedling },
    { label: "Manage Users", href: "/dashboard/admin/users", icon: FiUsers },
    { label: "All Batches", href: "/dashboard/admin/batches", icon: FiLayers },
    { label: "Transactions", href: "/dashboard/admin/transactions", icon: FiDollarSign },
  ],
};

const accountNavItems: NavItem[] = [
  { label: "My Profile", href: "/dashboard/profile", icon: FiUser },
  { label: "Back to Home", href: "/", icon: FiArrowLeft },
];

const menuItemClass =
  "h-9 rounded-lg px-2.5 text-sm font-medium text-green-950/80 hover:bg-green-100 hover:text-green-950 data-active:bg-green-200 data-active:font-medium data-active:text-green-950 data-active:hover:bg-green-200 [&_svg]:text-green-700 data-active:[&_svg]:text-current";

function getNavItems(role: DashboardRole, isVerified: boolean): NavItem[] {
  const roleItems = roleNavItems[role].map((item) =>
    item.requiresVerification && !isVerified
      ? { ...item, disabled: true }
      : item,
  );

  return [...roleItems, ...accountNavItems];
}

export default function DashboardSidebar({
  role,
  isVerified = false,
}: DashboardSidebarProps) {
  const pathname = usePathname();
  const { isMobile, setOpenMobile, state } = useSidebar();
  const navItems = getNavItems(role, isVerified);

  function handleNavClick() {
    if (isMobile) setOpenMobile(false);
  }

  return (
    <Sidebar collapsible="icon" className="border-r border-green-900/10">
      <SidebarHeader className="border-b border-green-900/10 px-3 py-4 group-data-[collapsible=icon]:px-1.5">
        <Link
          href="/"
          aria-label="KrishiHaat home"
          title="KrishiHaat home"
          className="flex items-center gap-2.5 rounded-lg px-1 py-0.5 text-lg font-bold tracking-tight text-primary transition hover:bg-green-100/70 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-0 group-data-[collapsible=icon]:px-0"
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
            <FaLeaf className="size-4" aria-hidden />
          </span>
          <span className="group-data-[collapsible=icon]:sr-only">
            KrishiHaat
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent className="px-1 py-2">
        <SidebarGroup className="p-1.5 group-data-[collapsible=icon]:p-1">
          <SidebarGroupLabel className="h-7 px-2.5 text-[11px] font-semibold tracking-[0.14em] text-green-900/55 uppercase">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-0.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const href = item.href;
                const isDisabled = Boolean(item.disabled || !href);

                return (
                  <SidebarMenuItem key={item.label}>
                    {isDisabled || !href ? (
                      // Base UI's TooltipTrigger consumes the `disabled` prop, so
                      // wrap the native disabled button in a tooltip trigger to
                      // keep it disabled and still show its label when collapsed.
                      <Tooltip>
                        <TooltipTrigger render={<span className="block w-full" />}>
                          <SidebarMenuButton
                            type="button"
                            disabled
                            className={menuItemClass}
                          >
                            <Icon aria-hidden />
                            <span className="group-data-[collapsible=icon]:sr-only">
                              {item.label}
                            </span>
                          </SidebarMenuButton>
                        </TooltipTrigger>
                        <TooltipContent
                          side="right"
                          align="center"
                          hidden={state !== "collapsed" || isMobile}
                        >
                          {item.label}
                        </TooltipContent>
                      </Tooltip>
                    ) : (
                      <SidebarMenuButton
                        render={<Link href={href} />}
                        isActive={pathname === href}
                        aria-current={pathname === href ? "page" : undefined}
                        tooltip={item.label}
                        onClick={handleNavClick}
                        className={menuItemClass}
                      >
                        <Icon aria-hidden />
                        <span className="group-data-[collapsible=icon]:sr-only">
                          {item.label}
                        </span>
                      </SidebarMenuButton>
                    )}
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
