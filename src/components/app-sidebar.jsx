"use client";

import * as React from "react";

import { NavProjects } from "@/components/nav-projects";
import { NavUser } from "@/components/nav-user";
import { TeamSwitcher } from "@/components/team-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import {
  GalleryVerticalEndIcon,
  ShoppingBasket,
  UsersRound,
  BookOpen,
  Settings,
} from "lucide-react";

// This is sample data.
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "HRD SHOP",
      logo: <GalleryVerticalEndIcon />,
      plan: "Admin V2.0",
    }
  ],
  projects: [
    {
      name: "Products",
      url: "/products",
      icon: <ShoppingBasket className="text-cyan-400" />,
    },
    {
      name: "Customer",
      url: "/customers",
      icon: <UsersRound className="text-cyan-400" />,
    },
    {
      name: "Categories",
      url: "#",
      icon: <BookOpen className="text-cyan-400" />,
    },
    ,
    {
      name: "Setting",
      url: "#",
      icon: <Settings className="text-cyan-400" />,
    },
  ],
};

export function AppSidebar({ ...props }) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavProjects projects={data.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
