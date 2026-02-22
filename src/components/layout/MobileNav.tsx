"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Search,
  Clock,
  BookOpen,
  MessageSquarePlus,
  Sparkles,
  GraduationCap,
  Tv,
  ShoppingBag,
  Landmark,
  Zap,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

const navItems = [
  { href: "/", label: "홈", icon: Home },
  { href: "/search", label: "필터 검색", icon: Search },
  { href: "/expiring", label: "종료 임박", icon: Clock },
  { href: "/guide", label: "활용 가이드", icon: BookOpen },
  { href: "/submit", label: "제보하기", icon: MessageSquarePlus },
];

const categoryItems = [
  { href: "/category/ai-saas", label: "AI·SaaS", icon: Sparkles },
  { href: "/category/education", label: "교육", icon: GraduationCap },
  { href: "/category/ott", label: "구독(OTT)", icon: Tv },
  { href: "/category/shopping", label: "쇼핑", icon: ShoppingBag },
  { href: "/category/finance", label: "금융 혜택", icon: Landmark },
];

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const pathname = usePathname();

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="left" className="w-72 p-0">
        <SheetHeader className="border-b px-6 py-4">
          <SheetTitle className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary">
              <Zap className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="text-lg font-bold">
              Promo<span className="text-primary">Hack</span>
            </span>
          </SheetTitle>
        </SheetHeader>

        <nav className="flex flex-col gap-1 p-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-muted ${
                  pathname === item.href
                    ? "bg-primary/5 text-primary"
                    : "text-muted-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}

          <Separator className="my-2" />

          <p className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            카테고리
          </p>

          {categoryItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-muted ${
                  pathname === item.href
                    ? "bg-primary/5 text-primary"
                    : "text-muted-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
