import { type LucideIcon } from "lucide-react";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@metube/ui";
import { Link, useRouterState } from "@tanstack/react-router";

export type INavMain = {
  groups: {
    label?: string;
    items: {
      title: string;
      url: string;
      icon?: LucideIcon;
    }[];
  }[];
};

export function NavMain({ groups }: INavMain) {
  const location = useRouterState({ select: (s) => s.location });

  const isActive = (path: string) => {
    return location.pathname.startsWith("/app" + path);
  };

  return groups.map(({ items, label }, idx) => (
    <SidebarGroup key={idx}>
      <SidebarGroupContent className="flex flex-col gap-2">
        <SidebarGroupLabel>{label}</SidebarGroupLabel>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                tooltip={item.title}
                isActive={isActive(item.url)}
                asChild
              >
                <Link to={"/app/" + item.url}>
                  {item.icon && <item.icon />}
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  ));
}
