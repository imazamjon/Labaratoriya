import json
import sys
from pathlib import Path

root = Path(sys.argv[1])

def edit(path, old, new):
    path = root / path
    content = path.read_text(encoding='utf-8')
    assert content.count(old) == 1, (path, old)
    path.write_text(content.replace(old, new), encoding='utf-8')

edit('src/components/PlayCheckout.android.tsx',
     "  const { uid, signedIn } = useSocial();\n  const [catalog, setCatalog]",
     """  const { uid, signedIn } = useSocial();
  if (!signedIn || !uid) return <Btn title="Xarid uchun hisobga kiring" onPress={() => router.push('/auth/email')} />;
  return <AccountCheckout key={uid} {...props} uid={uid} />;
}

function AccountCheckout({ uid, ...props }: PlayCheckoutProps & { uid: string }) {
  const [catalog, setCatalog]""")
edit('src/components/PlayCheckout.android.tsx',
     """  if (!signedIn) return <Btn title="Xarid uchun hisobga kiring" onPress={() => router.push('/auth/email')} />;
  if (!catalog?.products.length || !uid)""", '  if (!catalog?.products.length)')
edit('src/components/PlayCheckout.android.tsx',
     "product.oneTimePurchaseOfferDetailsAndroid?.find((offer) => !offer.offerId)",
     "product.discountOffers?.find((offer) => !offer.id && !offer.rentalDetailsAndroid && !offer.preorderDetailsAndroid)")
edit('src/components/PlayCheckout.android.tsx', 'option?.formattedPrice', 'option?.displayPrice')
edit('src/components/PlayCheckout.android.tsx', 'option?.offerToken)', 'option?.offerTokenAndroid ?? undefined)')
edit('src/components/PlayCheckout.android.tsx',
     "      await requestPurchase({ type: 'in-app', request: { google: { skus: [sku], obfuscatedAccountId: catalog.accountId, offerToken } } });",
     """      const result = await requestPurchase({ type: 'in-app', request: { google: { skus: [sku], obfuscatedAccountId: catalog.accountId, offerToken } } });
      const purchases = Array.isArray(result) ? result : result ? [result] : [];
      if (purchases.some((p) => p.purchaseState === 'pending')) {
        setNote('To‘lov tasdiqlanishi kutilmoqda');
        setBusy(false);
      }""")
edit('src/lib/api.ts', 'type Opts = { method?: Method; body?: unknown; auth?: boolean };', 'type Opts = { method?: Method; body?: unknown; auth?: boolean; timeoutMs?: number };')
edit('src/lib/api.ts', "body, auth = true }: Opts", "body, auth = true, timeoutMs = TIMEOUT_MS }: Opts")
edit('src/lib/api.ts', "JSON.stringify(body) }, TIMEOUT_MS);", "JSON.stringify(body) }, timeoutMs);")
edit('src/components/PlayCheckout.android.tsx', "method: 'POST', body: { productId:", "method: 'POST', timeoutMs: 22000, body: { productId:")
edit('server/src/playBilling.ts',
     "export async function publicSmsStatus",
     """async function availableCatalog(env: Env): Promise<Product[]> {
  const configured = catalog(env);
  if (!configured.length) return [];
  const { results } = await env.DB.prepare(
    "SELECT id AS item FROM content_stages WHERE org_id IS NULL AND free = 0 AND price > 0 UNION SELECT 'all:' || l.code FROM content_languages l WHERE l.bundle_price > 0 AND EXISTS (SELECT 1 FROM content_stages s WHERE s.lang = l.code AND s.org_id IS NULL AND s.free = 0 AND s.price > 0)",
  ).all<{ item: string }>();
  const sellable = new Set(results.map(({ item }) => item));
  return configured.filter(({ item }) => sellable.has(item));
}

export async function publicSmsStatus""")
edit('server/src/playBilling.ts', 'products: catalog(env)', 'products: await availableCatalog(env)')
edit('server/src/playBilling.ts',
     '  const product = catalog(env).find(({ id }) => id === productId);',
     """  const linked = await env.DB.prepare('SELECT item, product_id AS id, user_id FROM play_purchases WHERE token = ?1').bind(purchaseToken)
    .first<Product & { user_id: string | null }>();
  const product = linked?.user_id === me.id && linked.id === productId ? linked : (await availableCatalog(env)).find(({ id }) => id === productId);""")
edit('server/src/playBilling.ts',
     "if (!response.ok) return;\n    const receipt",
     """if (!response.ok) {
      if (response.status === 410) {
        await env.DB.prepare('UPDATE play_purchases SET active = 0, checked_at = ?2 WHERE token = ?1').bind(token, now).run();
      }
      return;
    }
    const receipt""")

path = root / 'app.json'
config = json.loads(path.read_text(encoding='utf-8'))
assert config['expo']['version'] == '1.01'
config['expo']['android']['version'] = '1.02'
path.write_text(json.dumps(config, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
