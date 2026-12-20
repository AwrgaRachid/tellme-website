// Public, verified product data (no costs). Ready for a future AI shopping assistant.
import { PRODUCTS, TIERS, TYPES, SIZES, SHIPPING, COLOR_NAME } from '../data/catalog.js';
export function GET() {
  const body = {
    brand: 'TELLME', currency: 'MAD', payment: 'cash on delivery', shipping: SHIPPING, sizes: SIZES,
    priceTiers: TIERS, types: Object.fromEntries(Object.entries(TYPES).map(([k, v]) => [k, { colors: v.colors, spec: v.spec.en }])),
    products: PRODUCTS.map((p) => ({ id: p.id, type: p.type, name: p.name, description: p.d.en, colors: [...new Set(p.images.map((x) => x[1]))].map((c) => COLOR_NAME.en[c]), url: `/p/${p.id}/` })),
  };
  return new Response(JSON.stringify(body, null, 2), { headers: { 'Content-Type': 'application/json' } });
}
