"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  GitPullRequest,
  Megaphone,
  Bot,
  Inbox,
  LogOut,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

const navItems = [
  { href: "/admin", label: "대시보드", icon: LayoutDashboard },
  { href: "/admin/pipeline", label: "파이프라인", icon: GitPullRequest },
  { href: "/admin/promotions", label: "프로모션", icon: Megaphone },
  { href: "/admin/scraper", label: "스크래퍼", icon: Bot },
  { href: "/admin/submissions", label: "제보", icon: Inbox },
];

export function AdminSidebar({
  role,
  displayName,
}: {
  role: string;
  displayName: string;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
  };

  return (
    <aside className="hidden w-60 shrink-0 border-r bg-white lg:block">
      <div className="flex h-full flex-col">
        {/* Header */}
        <div className="border-b px-4 py-4">
          <Link href="/admin" className="text-lg font-bold text-blue-600">
            PromoHack Admin
          </Link>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {displayName} · {role}
          </p>
        </div>

        {/* Nav */}
        <nav className="flex-1 space-y-1 px-2 py-4">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/admin" &&
                pathname.startsWith(item.href));
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                  isActive
                    ? "bg-blue-50 text-blue-700 font-medium"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="border-t px-2 py-4">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900"
          >
            <LogOut className="h-4 w-4" />
            로그아웃
          </button>
        </div>
      </div>
    </aside>
  );
}
