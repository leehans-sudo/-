-- TourLink 미니사이트·상호판매 데이터 구조 (기획서 2026-11-30 §6 기준 제안안)
-- 기존 소스(db/, drizzle/)의 실제 테이블과 대조 후 "없는 것만" 추가할 것. 기존 /b/ /c/ 데이터는 삭제·이동 금지.
-- SQLite / D1 문법 기준. Postgres 로 옮기면 TEXT→VARCHAR 등만 조정.

CREATE TABLE IF NOT EXISTS partner (
  id            TEXT PRIMARY KEY,
  category      TEXT NOT NULL,          -- hotel|restaurant|attraction|experience|event|shop|transport|agency
  role          TEXT NOT NULL DEFAULT 'both',  -- supplier|seller|both
  status        TEXT NOT NULL DEFAULT 'pending', -- pending|active|suspended|test
  name_i18n     TEXT NOT NULL,          -- JSON {"ko":"..","en":".."}
  tagline_i18n  TEXT,
  address_i18n  TEXT,
  map_url       TEXT,
  public_phone  TEXT,                   -- 공개 대표번호만. 개인 번호 금지
  website       TEXT,
  fields_i18n   TEXT,                   -- 업종 모듈 필드 JSON (modules.js 의 fields 키)
  created_at    TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS qr_code (
  slug          TEXT PRIMARY KEY,       -- 인쇄 후 변경 금지. 기존 /b/{slug} 그대로 사용
  partner_id    TEXT NOT NULL REFERENCES partner(id),
  spot_i18n     TEXT,                   -- 설치 위치 (프런트, 객실, 테이블 ...)
  active        INTEGER NOT NULL DEFAULT 1,
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS product (
  id            TEXT PRIMARY KEY,
  supplier_id   TEXT NOT NULL REFERENCES partner(id),
  name_i18n     TEXT NOT NULL,
  summary_i18n  TEXT,
  price_i18n    TEXT,                   -- NULL 이면 "가격 확인 중"
  booking_type  TEXT NOT NULL DEFAULT 'none',  -- external(공식 예약 링크)|inquiry(문의)|none
  booking_url   TEXT,
  conditions_i18n TEXT,                 -- 휴무·취소·환불
  status        TEXT NOT NULL DEFAULT 'draft'  -- draft|published|hidden
);

-- 판매 관계: 공급자가 이 판매자에게 이 상품 판매를 승인했는가
CREATE TABLE IF NOT EXISTS sales_relation (
  product_id    TEXT NOT NULL REFERENCES product(id),
  seller_id     TEXT NOT NULL REFERENCES partner(id),
  status        TEXT NOT NULL DEFAULT 'pending', -- pending|approved|stopped|expired|rejected
  valid_until   TEXT,
  contract_ver  TEXT,                   -- 수수료 등 조건 문서 버전 (금액은 계약 확정 후)
  updated_at    TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (product_id, seller_id)
);

-- 판매자 QR 진열 (순서)
CREATE TABLE IF NOT EXISTS qr_display (
  seller_id     TEXT NOT NULL REFERENCES partner(id),
  product_id    TEXT NOT NULL REFERENCES product(id),
  sort_order    INTEGER NOT NULL DEFAULT 0,
  visible       INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY (seller_id, product_id)
);

CREATE TABLE IF NOT EXISTS course (
  id            TEXT PRIMARY KEY,
  name_i18n     TEXT NOT NULL,
  region        TEXT,
  status        TEXT NOT NULL DEFAULT 'draft'
);
CREATE TABLE IF NOT EXISTS course_stop (
  course_id     TEXT NOT NULL REFERENCES course(id),
  seq           INTEGER NOT NULL,
  partner_id    TEXT REFERENCES partner(id),
  label_i18n    TEXT,
  PRIMARY KEY (course_id, seq)
);

-- 이벤트: 스캔·클릭은 "행동"일 뿐. 예약·이용·매출로 합산하지 말 것
CREATE TABLE IF NOT EXISTS event_log (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  name          TEXT NOT NULL,          -- qr_view|book_click|inquiry_open|inquiry_msg|share|lang
  qr_slug       TEXT,
  seller_id     TEXT,
  product_id    TEXT,
  lang          TEXT,
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
  -- IP·기기 식별자 등 개인정보는 저장하지 않음 (개인정보 처리방침 확정 전)
);

CREATE INDEX IF NOT EXISTS idx_event_slug ON event_log(qr_slug, created_at);
