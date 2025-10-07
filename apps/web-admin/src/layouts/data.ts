import {
  UserIcon,
  UserCogIcon,
  VideoIcon,
  MessageCircleIcon,
  TvIcon,
  LayoutGridIcon,
  HashIcon,
  MonitorSmartphoneIcon,
  WalletIcon,
  MailIcon,
  DatabaseIcon,
  SettingsIcon,
  SearchIcon,
  TagsIcon,
  GlobeIcon,
} from "lucide-react";
import type { INavMain } from "./components/nav-main";
import type { IAuth } from "@/modules/auth/stores/useAuthStore";
import { hasPermission } from "@metube/utils";

type ISidebarData = {
  user: {
    name: string;
    email: string;
    avatar: string;
  };
} & INavMain;

export function getSidebarData(user: IAuth): ISidebarData {
  const buildGroup = (
    label: string,
    items: (false | INavMain["groups"][number]["items"][number])[]
  ): INavMain["groups"][number] | null => {
    const filteredItems = items.filter(
      Boolean
    ) as INavMain["groups"][number]["items"];
    return filteredItems.length > 0 ? { label, items: filteredItems } : null;
  };

  const groups: INavMain["groups"] = [
    buildGroup("Main", [
      hasPermission(user.permissions, "subscriptions.view", user.role) && {
        title: "Subscription Packages",
        url: "/subscriptions",
        icon: TagsIcon,
      },
      hasPermission(user.permissions, "domains.view", user.role) && {
        title: "Domains",
        url: "/domains",
        icon: GlobeIcon,
      },
    ]),
    buildGroup("User & Staff", [
      hasPermission(user.permissions, "users.view", user.role) && {
        title: "User Management",
        url: "/users",
        icon: UserIcon,
      },
      hasPermission(user.permissions, "staff.view", user.role) && {
        title: "Staff Management",
        url: "/staff",
        icon: UserCogIcon,
      },
    ]),
    buildGroup("Content", [
      hasPermission(user.permissions, "content.view", user.role) && {
        title: "Video Management",
        url: "/videos",
        icon: VideoIcon,
      },
      hasPermission(user.permissions, "content.view", user.role) && {
        title: "Comments",
        url: "/comments",
        icon: MessageCircleIcon,
      },
      hasPermission(user.permissions, "content.view", user.role) && {
        title: "Channel Management",
        url: "/channels",
        icon: TvIcon,
      },
    ]),
    buildGroup("Reports & Support", [
      hasPermission(user.permissions, "search.view", user.role) && {
        title: "Search Keywords",
        url: "/search-keywords",
        icon: SearchIcon,
      },
    ]),
    buildGroup("Classification", [
      hasPermission(user.permissions, "content.view", user.role) && {
        title: "Categories",
        url: "/categories",
        icon: LayoutGridIcon,
      },
      hasPermission(user.permissions, "content.view", user.role) && {
        title: "Hashtags",
        url: "/hashtags",
        icon: HashIcon,
      },
    ]),
    buildGroup("Settings", [
      hasPermission(user.permissions, "settings.view", user.role) && {
        title: "App Configuration",
        url: "/settings/app",
        icon: MonitorSmartphoneIcon,
      },
      hasPermission(user.permissions, "settings.view", user.role) && {
        title: "Payment Settings",
        url: "/settings/payment",
        icon: WalletIcon,
      },
      hasPermission(user.permissions, "settings.view", user.role) && {
        title: "Email Templates",
        url: "/settings/email",
        icon: MailIcon,
      },
      hasPermission(user.permissions, "settings.view", user.role) && {
        title: "Storage Settings",
        url: "/settings/storage",
        icon: DatabaseIcon,
      },
      hasPermission(user.permissions, "settings.view", user.role) && {
        title: "System Settings",
        url: "/settings/system",
        icon: SettingsIcon,
      },
    ]),
  ].filter(Boolean) as INavMain["groups"];

  return {
    user: {
      name: user?.name ?? "...",
      email: user?.email ?? "...",
      avatar: user?.image ?? "...",
    },
    groups,
  };
}

// TODO: search keyword, subscription (payking), seo config for domain,

//  groups: [
//       // {
//       //   label: "Main",
//       //   items: [
//       //     { title: "Dashboard", url: "/dashboard", icon: HomeIcon },
//       //     { title: "Statistics", url: "/statistics", icon: BarChart2Icon },
//       //     {
//       //       title: "Subscription Packages",
//       //       url: "/subscriptions",
//       //       icon: TagsIcon,
//       //     },
//       //     { title: "Notifications", url: "/notifications", icon: BellIcon },
//       //     { title: "Domains", url: "/domains", icon: GlobeIcon },
//       //     { title: "Monetization", url: "/monetization", icon: DollarSignIcon },
//       //     { title: "Wallet", url: "/wallet", icon: CreditCardIcon },
//       //   ],
//       // },
//       {
//         label: "User & Staff",
//         items: [
//           hasPermission(user.permissions, "users.view") && {
//             title: "User Management",
//             url: "/users",
//             icon: UserIcon,
//           },
//           hasPermission(user.permissions, "staff.view") && {
//             title: "Staff Management",
//             url: "/staff",
//             icon: UserCogIcon,
//           },
//         ].filter(Boolean) as NavGroup["items"],
//       },
//       hasPermission(user.permissions, "content.view") && {
//         label: "Content",
//         items: [
//           { title: "Video Management", url: "/videos", icon: VideoIcon },
//           // { title: "Short Videos", url: "/short-videos", icon: FilmIcon },
//           // { title: "Sound Management", url: "/sounds", icon: MusicIcon },
//           { title: "Comments", url: "/comments", icon: MessageCircleIcon },
//           { title: "Channel Management", url: "/channels", icon: TvIcon },
//         ],
//       },
//       // {
//       //   label: "Reports & Support",
//       //   items: [
//       //     { title: "Reports", url: "/reports", icon: FileWarningIcon },
//       //     {
//       //       title: "Support Tickets",
//       //       url: "/support-tickets",
//       //       icon: LifeBuoyIcon,
//       //     },
//       //     {
//       //       title: "Search Keywords",
//       //       url: "/search-keywords",
//       //       icon: SearchIcon,
//       //     },
//       //   ],
//       // },
//       hasPermission(user.permissions, "content.view") && {
//         label: "Classification",
//         items: [
//           { title: "Categories", url: "/categories", icon: LayoutGridIcon },
//           { title: "Hashtags", url: "/hashtags", icon: HashIcon },
//         ],
//       },
//       hasPermission(user.permissions, "settings.view") && {
//         label: "Settings",
//         items: [
//           // { title: "Ad Management", url: "/settings/ads", icon: BarChartIcon },
//           {
//             title: "App Configuration",
//             url: "/settings/app",
//             icon: MonitorSmartphoneIcon,
//           },
//           // {
//           //   title: "Short Videos",
//           //   url: "/settings/short-videos",
//           //   icon: FilmIcon,
//           // },
//           // {
//           //   title: "Paywall UI",
//           //   url: "/settings/paywall-ui",
//           //   icon: PanelTopIcon,
//           // },
//           {
//             title: "Payment Settings",
//             url: "/settings/payment",
//             icon: WalletIcon,
//           },
//           { title: "Email Templates", url: "/settings/email", icon: MailIcon },
//           {
//             title: "Storage Settings",
//             url: "/settings/storage",
//             icon: DatabaseIcon,
//           },
//           {
//             title: "System Settings",
//             url: "/settings/system",
//             icon: SettingsIcon,
//           },
//           // {
//           //   title: "Content Moderation",
//           //   url: "/settings/moderation",
//           //   icon: ShieldCheckIcon,
//           // },
//           // { title: "AI Settings", url: "/settings/ai", icon: CpuIcon },
//           // { title: "API Documentation", url: "/settings/api", icon: Code2Icon },
//           // {
//           //   title: "Load Balancer",
//           //   url: "/settings/load-balancer",
//           //   icon: ServerIcon,
//           // },
//         ],
//       },
//     ]
