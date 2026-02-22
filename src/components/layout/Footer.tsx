import Link from "next/link";
import { Zap } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="border-t bg-slate-900 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="mb-3 flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary">
                <Zap className="h-3.5 w-3.5 text-white" />
              </div>
              <span className="text-lg font-bold text-white">
                Promo<span className="text-blue-400">Hack</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed">
              영어로 먼저 뜨는 혜택,
              <br />
              한국에서 되는 것만 골라드립니다.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">카테고리</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/category/ai-saas" className="transition-colors hover:text-white">
                  AI·SaaS
                </Link>
              </li>
              <li>
                <Link href="/category/education" className="transition-colors hover:text-white">
                  교육
                </Link>
              </li>
              <li>
                <Link href="/category/ott" className="transition-colors hover:text-white">
                  구독(OTT)
                </Link>
              </li>
              <li>
                <Link href="/category/shopping" className="transition-colors hover:text-white">
                  쇼핑
                </Link>
              </li>
              <li>
                <Link href="/category/finance" className="transition-colors hover:text-white">
                  금융 혜택
                </Link>
              </li>
            </ul>
          </div>

          {/* Guides */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">가이드</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/guide/cancel-auto-payment" className="transition-colors hover:text-white">
                  자동결제 막는 법
                </Link>
              </li>
              <li>
                <Link href="/guide/korean-card-tips" className="transition-colors hover:text-white">
                  한국 카드 결제 팁
                </Link>
              </li>
              <li>
                <Link href="/guide/student-verification" className="transition-colors hover:text-white">
                  학생 인증 가이드
                </Link>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">바로가기</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/search" className="transition-colors hover:text-white">
                  필터 검색
                </Link>
              </li>
              <li>
                <Link href="/expiring" className="transition-colors hover:text-white">
                  종료 임박
                </Link>
              </li>
              <li>
                <Link href="/submit" className="transition-colors hover:text-white">
                  혜택 제보하기
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-slate-700" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs md:flex-row">
          <p>
            &copy; 2026 PromoHack. 정보 제공 목적이며, 혜택의 정확성을
            보장하지 않습니다.
          </p>
          <p className="text-slate-500">
            각 서비스의 약관과 정책을 반드시 확인하세요.
          </p>
        </div>
      </div>
    </footer>
  );
}
