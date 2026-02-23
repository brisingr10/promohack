import Link from "next/link";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const quickFilters = [
  { label: "무료 체험", href: "/search?q=무료체험" },
  { label: "학생 혜택", href: "/search?student=true" },
  { label: "VPN 불필요", href: "/search?novpn=true" },
  { label: "AI 도구", href: "/category/ai-saas" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[oklch(0.97_0.012_75)] to-background pb-12 pt-16 lg:pb-16 lg:pt-24">
      {/* Background decoration — warm paper wash */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-[oklch(0.90_0.03_75/0.20)] blur-3xl" />
        <div className="absolute right-1/4 bottom-0 h-72 w-72 rounded-full bg-[oklch(0.88_0.04_255/0.12)] blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-4 text-xs bg-card/80 border-primary/20 text-primary hover:bg-card/80">
            해외 프로모션 실시간 검증
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight text-foreground lg:text-5xl">
            영어로 먼저 뜨는 혜택,
            <br />
            <span className="text-primary">한국에서 되는 것만</span>{" "}
            골라드립니다
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-base text-muted-foreground lg:text-lg">
            해외 SaaS, AI 도구, 구독 서비스의 무료 체험·크레딧·할인을
            한국어로 정리하고 실행 가이드까지 제공합니다.
          </p>

          {/* Search */}
          <div className="mx-auto mt-8 max-w-md">
            <Link href="/search">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  readOnly
                  placeholder="서비스명이나 혜택을 검색하세요..."
                  className="h-12 cursor-pointer rounded-xl bg-card pl-10 text-sm shadow-[0_1px_3px_oklch(0.20_0.01_55/0.05)] border-border/50 hover:border-primary/30 transition-colors"
                />
              </div>
            </Link>
          </div>

          {/* Quick filters */}
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {quickFilters.map((f) => (
              <Link key={f.label} href={f.href}>
                <Badge
                  variant="secondary"
                  className="cursor-pointer px-3 py-1 text-xs transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  {f.label}
                </Badge>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
