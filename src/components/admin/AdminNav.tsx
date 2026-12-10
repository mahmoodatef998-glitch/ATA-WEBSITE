"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const items = [
  ["/admin", "Dashboard"],
  ["/admin/leads", "Leads"],
  ["/admin/clicks", "Clicks"],
  ["/admin/projects", "Projects"],
  ["/admin/articles", "Articles"],
  ["/admin/prices", "Price list"],
  ["/admin/seo", "SEO"],
  ["/admin/plan", "Content plan"],
  ["/admin/report", "Report"],
  ["/admin/security", "Security"],
] as const;

export function AdminNav() {
  const path = usePathname();
  return (
    <nav aria-label="Admin" className="flex flex-wrap gap-1 text-sm">
      {items.map(([href, label]) => {
        const active = href === "/admin" ? path === "/admin" : path.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn("rounded-md px-2.5 py-1.5 font-medium hover:bg-surface", active ? "bg-brand-100 text-brand-900" : "text-fg")}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
