-- PromoHack Initial Schema
-- Run this in Supabase SQL Editor

-- ═══════════════════════════════════════════════════
-- ENUM TYPES
-- ═══════════════════════════════════════════════════

CREATE TYPE category_slug AS ENUM ('ai-saas', 'education', 'ott', 'shopping', 'finance');
CREATE TYPE benefit_type AS ENUM ('free_trial', 'credit', 'discount_percent', 'discount_amount', 'free_tier');
CREATE TYPE korea_status AS ENUM ('available', 'conditional', 'unavailable');
CREATE TYPE risk_level AS ENUM ('low', 'medium', 'high');
CREATE TYPE target_audience AS ENUM ('new_user', 'existing_user', 'student', 'anyone');
CREATE TYPE requirement_type AS ENUM ('card', 'phone', 'student_id', 'vpn', 'email', 'none');
CREATE TYPE promotion_status AS ENUM ('draft', 'pending_review', 'approved', 'rejected', 'expired', 'archived');
CREATE TYPE scrape_source AS ENUM ('reddit', 'product_hunt', 'hacker_news', 'manual', 'user_submit', 'blog', 'other');
CREATE TYPE pipeline_stage AS ENUM ('scraped', 'ai_analyzed', 'pending_review', 'approved', 'rejected');

-- ═══════════════════════════════════════════════════
-- PROMOTIONS (핵심 테이블)
-- ═══════════════════════════════════════════════════

CREATE TABLE promotions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,

  -- 서비스 정보
  service_name TEXT NOT NULL,
  service_name_ko TEXT,
  logo_url TEXT DEFAULT '/logos/default.svg',
  category category_slug NOT NULL,
  url TEXT NOT NULL,

  -- 혜택 (flat 컬럼 - 쿼리/필터 용이)
  benefit_type benefit_type NOT NULL,
  benefit_description TEXT NOT NULL,
  benefit_estimated_value_krw INTEGER,
  benefit_duration TEXT,

  -- 대상
  target_audience target_audience[] NOT NULL DEFAULT '{anyone}',
  is_student_only BOOLEAN NOT NULL DEFAULT FALSE,
  region_restriction TEXT,

  -- 한국 이용 가능 여부
  korea_status korea_status NOT NULL DEFAULT 'available',
  korea_status_note TEXT,

  -- 기간
  expiry_date DATE,
  is_first_come_first_served BOOLEAN NOT NULL DEFAULT FALSE,
  is_ongoing BOOLEAN NOT NULL DEFAULT FALSE,

  -- 요구사항
  requirements requirement_type[] NOT NULL DEFAULT '{none}',
  requirement_notes TEXT,

  -- 리스크
  risk_level risk_level NOT NULL DEFAULT 'low',
  risk_note TEXT,

  -- 가이드 (JSONB - 통째로 읽기)
  execution_steps JSONB NOT NULL DEFAULT '[]',
  cancellation_guide JSONB,

  -- 검증/신뢰
  last_verified_date DATE NOT NULL DEFAULT CURRENT_DATE,
  success_count INTEGER NOT NULL DEFAULT 0,

  -- 메타
  tags TEXT[] NOT NULL DEFAULT '{}',
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  status promotion_status NOT NULL DEFAULT 'draft',

  -- 수집 출처 추적
  source scrape_source NOT NULL DEFAULT 'manual',
  source_url TEXT,
  source_id TEXT,

  -- 타임스탬프
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  published_at TIMESTAMPTZ,

  -- 관리자
  reviewed_by UUID REFERENCES auth.users(id),
  review_notes TEXT
);

-- 인덱스
CREATE INDEX idx_promotions_status ON promotions(status);
CREATE INDEX idx_promotions_category ON promotions(category);
CREATE INDEX idx_promotions_korea_status ON promotions(korea_status);
CREATE INDEX idx_promotions_featured ON promotions(featured) WHERE featured = TRUE;
CREATE INDEX idx_promotions_expiry ON promotions(expiry_date) WHERE expiry_date IS NOT NULL;
CREATE INDEX idx_promotions_created ON promotions(created_at DESC);
CREATE UNIQUE INDEX idx_promotions_source_dedup ON promotions(source, source_id) WHERE source_id IS NOT NULL;

-- 풀텍스트 검색 (IMMUTABLE 함수로 래핑)
CREATE OR REPLACE FUNCTION promotions_search_text(p promotions) RETURNS tsvector
LANGUAGE sql IMMUTABLE AS $$
  SELECT to_tsvector('simple',
    COALESCE(p.service_name, '') || ' ' ||
    COALESCE(p.service_name_ko, '') || ' ' ||
    COALESCE(p.benefit_description, '') || ' ' ||
    COALESCE(array_to_string(p.tags, ' '), '')
  );
$$;

CREATE INDEX idx_promotions_search ON promotions USING GIN (
  promotions_search_text(promotions)
);

-- updated_at 자동 갱신
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER promotions_updated_at
  BEFORE UPDATE ON promotions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ═══════════════════════════════════════════════════
-- SCRAPE_RUNS (스크래핑 실행 기록)
-- ═══════════════════════════════════════════════════

CREATE TABLE scrape_runs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source scrape_source NOT NULL,
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  status TEXT NOT NULL DEFAULT 'running',
  items_found INTEGER DEFAULT 0,
  items_new INTEGER DEFAULT 0,
  items_analyzed INTEGER DEFAULT 0,
  error_message TEXT,
  metadata JSONB DEFAULT '{}'
);

CREATE INDEX idx_scrape_runs_source ON scrape_runs(source, started_at DESC);

-- ═══════════════════════════════════════════════════
-- SCRAPED_ITEMS (원본 스크래핑 콘텐츠 + AI 분석)
-- ═══════════════════════════════════════════════════

CREATE TABLE scraped_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  scrape_run_id UUID REFERENCES scrape_runs(id) ON DELETE CASCADE,

  source scrape_source NOT NULL,
  source_id TEXT NOT NULL,
  source_url TEXT NOT NULL,

  title TEXT NOT NULL,
  content TEXT,
  author TEXT,
  score INTEGER,
  comment_count INTEGER,

  -- AI 처리 상태
  pipeline_stage pipeline_stage NOT NULL DEFAULT 'scraped',
  ai_analysis JSONB,
  ai_confidence REAL,
  ai_is_deal BOOLEAN,

  -- 생성된 프로모션 연결
  promotion_id UUID REFERENCES promotions(id) ON DELETE SET NULL,

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  processed_at TIMESTAMPTZ,

  UNIQUE(source, source_id)
);

CREATE INDEX idx_scraped_items_stage ON scraped_items(pipeline_stage);
CREATE INDEX idx_scraped_items_is_deal ON scraped_items(ai_is_deal) WHERE ai_is_deal = TRUE;
CREATE INDEX idx_scraped_items_run ON scraped_items(scrape_run_id);

-- ═══════════════════════════════════════════════════
-- USER_SUBMISSIONS (/submit 페이지)
-- ═══════════════════════════════════════════════════

CREATE TABLE user_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_name TEXT NOT NULL,
  benefit_description TEXT,
  category category_slug,
  korea_status korea_status,
  url TEXT,
  additional_info TEXT,

  status TEXT NOT NULL DEFAULT 'pending',
  promotion_id UUID REFERENCES promotions(id),

  submitter_email TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ═══════════════════════════════════════════════════
-- ADMIN_PROFILES
-- ═══════════════════════════════════════════════════

CREATE TABLE admin_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'reviewer',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ═══════════════════════════════════════════════════
-- AI_USAGE_LOG (비용 추적)
-- ═══════════════════════════════════════════════════

CREATE TABLE ai_usage_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  scraped_item_id UUID REFERENCES scraped_items(id),
  model TEXT NOT NULL,
  input_tokens INTEGER NOT NULL,
  output_tokens INTEGER NOT NULL,
  estimated_cost_usd REAL,
  purpose TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ═══════════════════════════════════════════════════
-- ROW LEVEL SECURITY
-- ═══════════════════════════════════════════════════

ALTER TABLE promotions ENABLE ROW LEVEL SECURITY;
ALTER TABLE scraped_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE scrape_runs ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_usage_log ENABLE ROW LEVEL SECURITY;

-- 공개: approved 프로모션만 읽기
CREATE POLICY "Public read approved promotions"
  ON promotions FOR SELECT
  USING (status = 'approved');

-- Admin: 프로모션 전체 접근
CREATE POLICY "Admin full access promotions"
  ON promotions FOR ALL
  USING (EXISTS (SELECT 1 FROM admin_profiles WHERE id = auth.uid()));

-- Admin: scraped_items 접근
CREATE POLICY "Admin access scraped_items"
  ON scraped_items FOR ALL
  USING (EXISTS (SELECT 1 FROM admin_profiles WHERE id = auth.uid()));

-- Admin: scrape_runs 접근
CREATE POLICY "Admin access scrape_runs"
  ON scrape_runs FOR ALL
  USING (EXISTS (SELECT 1 FROM admin_profiles WHERE id = auth.uid()));

-- 공개: 누구나 제보 가능
CREATE POLICY "Anyone can submit"
  ON user_submissions FOR INSERT
  WITH CHECK (TRUE);

-- Admin: 제보 관리
CREATE POLICY "Admin manage submissions"
  ON user_submissions FOR ALL
  USING (EXISTS (SELECT 1 FROM admin_profiles WHERE id = auth.uid()));

-- Admin: AI 로그 접근
CREATE POLICY "Admin access ai_usage_log"
  ON ai_usage_log FOR ALL
  USING (EXISTS (SELECT 1 FROM admin_profiles WHERE id = auth.uid()));

-- Admin: 프로필 읽기
CREATE POLICY "Admin read own profile"
  ON admin_profiles FOR SELECT
  USING (id = auth.uid());
