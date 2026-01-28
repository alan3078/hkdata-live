"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  BarChart3,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faHouseMedical,
  faNotesMedical,
  faHeartbeat,
  faHospital,
  faChartLine,
  faDatabase,
  faGear,
  faVirus,
  faSyringe,
  faChartPie,
  faListCheck,
  faChartBar,
} from "@fortawesome/free-solid-svg-icons";

interface NavLeaf {
  title: string;
  href?: string;
  icon?: any;
}

interface NavGroup {
  title: string;
  items: NavLeaf[];
}

interface NavItem {
  title: string;
  href?: string;
  icon: any;
  subItems?: NavLeaf[];
  subGroups?: NavGroup[];
}

const navItems: NavItem[] = [
  {
    title: "主頁",
    href: "/",
    icon: faHouse,
  },
  {
    title: "衛生",
    href: "/health",
    icon: faHouseMedical,
    subGroups: [
      {
        title: "醫療服務監測",
        items: [
          { title: "急症室等候時間", href: "/health/aed", icon: faHeartbeat },
          { title: "住院服務量", href: "/health/inpatient", icon: faChartLine },
        ],
      },
      {
        title: "流行病監測",
        items: [
          { title: "流感速遞", icon: faVirus },
          { title: "COVID-19 數據回顧", icon: faVirus },
          { title: "疫苗接種", icon: faSyringe },
        ],
      },
      {
        title: "公共衛生統計",
        items: [
          { title: "出生/死亡統計", icon: faChartBar },
          { title: "註冊藥劑名單", icon: faListCheck },
          { title: "醫療開支", icon: faChartPie },
        ],
      },
      {
        title: "視覺化圖表",
        items: [
          { title: "數據圖表", href: "/health/charts", icon: faChartLine },
        ],
      },
    ],
  },
  {
    title: "資料來源",
    href: "/datasources",
    icon: faDatabase,
  },
  {
    title: "設定",
    href: "/settings",
    icon: faGear,
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [openCategories, setOpenCategories] = useState<string[]>(["衛生"]);

  const renderIcon = (icon: any, className: string) => {
    if (!icon) return <span className={className} />;
    if (icon.iconName && icon.prefix) {
      return <FontAwesomeIcon icon={icon} className={className} />;
    }
    const IconComp = icon;
    return <IconComp className={className} />;
  };

  const toggleCategory = (title: string) => {
    setOpenCategories((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title]
    );
  };

  const isActive = (href?: string) => href && pathname === href;
  const isCategoryActive = (item: NavItem) => {
    if (item.href && pathname.startsWith(item.href) && item.href !== "/") return true;
    if (item.subItems?.some((subItem) => subItem.href && pathname.startsWith(subItem.href!))) return true;
    if (item.subGroups?.some((group) => group.items.some((leaf) => leaf.href && pathname.startsWith(leaf.href)))) return true;
    return false;
  };

  type NavEntry = NavItem | NavLeaf;

  const renderNavItem = (item: NavEntry, isSubItem = false) => {
    const navItem = item as NavItem;
    const hasSubItems = (navItem.subItems && navItem.subItems.length > 0) || (navItem.subGroups && navItem.subGroups.length > 0);
    const isOpen = openCategories.includes(item.title);
    const categoryActive = isCategoryActive(navItem);
    const active = isActive(item.href);

    if (hasSubItems && !collapsed) {
      return (
        <div key={item.title}>
          {item.href ? (
            <Link href={item.href}>
              <div className="flex items-center gap-0">
                <button
                  className={cn(
                    "flex flex-1 items-center gap-3 rounded-l-lg px-3 py-2 text-sm font-medium transition-colors",
                    categoryActive || active
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  )}
                >
                  {renderIcon(item.icon, "h-5 w-5 shrink-0")}
                  <span className="flex-1 text-left">{item.title}</span>
                </button>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    toggleCategory(item.title);
                  }}
                  className={cn(
                    "flex items-center justify-center rounded-r-lg px-2 py-2 text-sm font-medium transition-colors",
                    categoryActive || active
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  )}
                >
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
              </div>
            </Link>
          ) : (
            <button
              onClick={() => toggleCategory(item.title)}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                categoryActive
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              {renderIcon(item.icon, "h-5 w-5 shrink-0")}
              <span className="flex-1 text-left">{item.title}</span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform",
                  isOpen && "rotate-180"
                )}
              />
            </button>
          )}
          {isOpen && (
            <div className="ml-4 mt-1 space-y-1">
              {navItem.subItems &&
                navItem.subItems.map((subItem: NavLeaf) => renderNavItem(subItem, true))}

              {navItem.subGroups &&
                navItem.subGroups.map((group: NavGroup) => (
                  <div key={group.title} className="space-y-1">
                    <div className="px-1 py-1 text-xs font-semibold text-muted-foreground/80">
                      {group.title}
                    </div>
                    {group.items.map((leaf: NavLeaf) => (
                      leaf.href ? (
                        <Link
                          key={leaf.title}
                          href={leaf.href}
                          className={cn(
                            "flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm transition-colors",
                            pathname.startsWith(leaf.href)
                              ? "bg-primary text-primary-foreground"
                              : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                          )}
                        >
                          {renderIcon(leaf.icon, "h-4 w-4")}
                          <span>{leaf.title}</span>
                        </Link>
                      ) : (
                        <div
                          key={leaf.title}
                          className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm text-muted-foreground"
                        >
                          {renderIcon(leaf.icon, "h-4 w-4" )}
                          <span>{leaf.title}</span>
                        </div>
                      )
                    ))}
                  </div>
                ))}
            </div>
          )}
        </div>
      );
    }

    if (!item.href) return null;

    return (
      <Link
        key={item.href}
        href={item.href}
        className={cn(
          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
          isSubItem && "py-1.5",
          active
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
        )}
      >
        {renderIcon(item.icon, cn("shrink-0", isSubItem ? "h-4 w-4" : "h-5 w-5"))}
        {!collapsed && <span>{item.title}</span>}
      </Link>
    );
  };

  return (
    <aside
      className={cn(
        "relative flex flex-col border-r bg-card transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center border-b px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Activity className="h-5 w-5 text-primary-foreground" />
          </div>
          {!collapsed && (
            <span className="text-lg font-bold text-foreground">
              HK DataFlow
            </span>
          )}
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-2">
        {navItems.map((item) => renderNavItem(item))}
      </nav>

      {/* Collapse Button */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute -right-3 top-20 h-6 w-6 rounded-full border bg-background shadow-md"
        onClick={() => setCollapsed(!collapsed)}
      >
        {collapsed ? (
          <ChevronRight className="h-4 w-4" />
        ) : (
          <ChevronLeft className="h-4 w-4" />
        )}
      </Button>

      {/* Footer */}
      <div className="border-t p-4 mt-auto">
        {!collapsed && (
          <p className="text-xs text-muted-foreground">
            數據來源：data.gov.hk
          </p>
        )}
      </div>
    </aside>
  );
}
