"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Menu, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { MobileNav } from "./MobileNav";

const navItems = [
  { href: "/", label: "홈" },
  { href: "/search", label: "검색" },
  { href: "/expiring", label: "종료 임박" },
  { href: "/guide", label: "가이드" },
  { href: "/submit", label: "제보하기" },
];

const categoryItems = [
  { href: "/category/ai-saas", label: "AI·SaaS" },
  { href: "/category/education", label: "교육" },
  { href: "/category/ott", label: "구독(OTT)" },
  { href: "/category/shopping", label: "쇼핑" },
  { href: "/category/finance", label: "금융 혜택" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Zap className="h-4 w-4 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">
              Promo<span className="text-primary">Hack</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-muted ${
                  pathname === item.href
                    ? "text-primary"
                    : "text-muted-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}

            {/* Category Dropdown */}
            <div className="group relative">
              <button
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-muted ${
                  pathname.startsWith("/category")
                    ? "text-primary"
                    : "text-muted-foreground"
                }`}
              >
                카테고리
              </button>
              <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                <div className="rounded-xl border bg-card p-2 shadow-lg">
                  {categoryItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block rounded-lg px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground whitespace-nowrap"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <Link href="/search" className="lg:hidden">
              <Button variant="ghost" size="icon">
                <Search className="h-5 w-5" />
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <MobileNav
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
    </>
  );
}
