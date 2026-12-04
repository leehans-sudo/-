// TourLink 미니사이트 — TypeScript 타입 (기존 Next.js/Worker 소스로 옮길 때 사용)
// 기존 소스의 타입과 이름이 겹치면 기존 것을 우선하고 이 파일은 참고용으로만 쓸 것.

export type LangCode = "en" | "ko" | "ja" | "zh-CN" | "zh-TW" | "th" | "vi" | "id" | "es" | "fr";
export type I18n = Partial<Record<LangCode, string>>;

export type Category =
  | "hotel" | "restaurant" | "attraction" | "experience"
  | "event" | "shop" | "transport" | "agency";

export type PartnerRole = "supplier" | "seller" | "both";

export interface Partner {
  id: string;
  category: Category;
  role: PartnerRole;
  status: "pending" | "active" | "suspended" | "test";
  name: I18n;
  tagline?: I18n;
  address?: I18n;
  mapUrl?: string;
  publicPhone?: string;
  website?: string;
  fields: Record<string, I18n | string>; // modules.js fields 키
}

export interface QrCode { slug: string; partnerId: string; spot?: I18n; active: boolean; }

export interface Product {
  id: string;
  supplierId: string;
  name: I18n;
  summary?: I18n;
  price?: I18n | null;
  booking: { type: "external" | "inquiry" | "none"; url?: string };
  conditions?: I18n;
  status: "draft" | "published" | "hidden";
}

export interface SalesRelation {
  productId: string;
  sellerId: string;
  status: "pending" | "approved" | "stopped" | "expired" | "rejected";
  validUntil?: string; // YYYY-MM-DD
  contractVer?: string;
}

export interface QrDisplay { sellerId: string; productId: string; sortOrder: number; visible: boolean; }

/** 판매자 QR에 보일 상품 (서버에서 반드시 다시 검사) */
export function visibleProducts(
  sellerId: string, displays: QrDisplay[], products: Product[], relations: SalesRelation[], today = new Date().toISOString().slice(0, 10)
): Product[] {
  return displays
    .filter(d => d.sellerId === sellerId && d.visible)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map(d => products.find(p => p.id === d.productId && p.status === "published"))
    .filter((p): p is Product => !!p)
    .filter(p => {
      if (p.supplierId === sellerId) return true;
      const r = relations.find(x => x.productId === p.id && x.sellerId === sellerId);
      return !!r && r.status === "approved" && (!r.validUntil || r.validUntil >= today);
    });
}
