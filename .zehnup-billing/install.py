import json
import shutil
import sys
from pathlib import Path

root = Path(sys.argv[1])
staging = Path(__file__).parent
edits = {}

def change(file, old, new):
    path = root / file
    original = edits.get(path)
    if original is None:
        original = path.read_text(encoding='utf-8-sig')
    assert original.count(old) == 1, (file, old)
    edits[path] = original.replace(old, new)

change('server/src/types.ts', '  ESKIZ_EMAIL?: string;', '  PLAY_BILLING_SERVICE_ACCOUNT?: string;\n  PLAY_BILLING_PRODUCTS?: string;\n  ESKIZ_EMAIL?: string;')
change('server/deploy/vps.mjs', "  'CLICK_SECRET_KEY', 'PAYMENT_RETURN_URL',", "  'CLICK_SECRET_KEY', 'PAYMENT_RETURN_URL',\n  'PLAY_BILLING_SERVICE_ACCOUNT', 'PLAY_BILLING_PRODUCTS',")
change('server/src/index.ts', "import { clickComplete", "import { playCatalog, publicSmsStatus, verifyPlayPurchase } from './playBilling';\nimport { clickComplete")
change('server/src/index.ts', "  .on('POST', '/auth/otp/send', otpSend)", "  .on('GET', '/auth/otp/status', publicSmsStatus)\n  .on('POST', '/auth/otp/send', otpSend)")
change('server/src/index.ts', "  .on('GET', '/me/purchases', myPurchases)", "  .on('GET', '/me/purchases', myPurchases)\n  .on('GET', '/payments/play/catalog', playCatalog)\n  .on('POST', '/payments/play/verify', verifyPlayPurchase)")
change('server/src/payments.ts', "import { requireUser } from './users';", "import { requireUser } from './users';\nimport { refreshPlayPurchases } from './playBilling';")
change('server/src/payments.ts',
       "  const { results } = await env.DB.prepare('SELECT item FROM purchases WHERE user_id = ?1 ORDER BY created_at').bind(me.id).all<{ item: string }>();",
       """  await refreshPlayPurchases(env, me.id).catch(() => {});
  const { results } = await env.DB.prepare(
    'SELECT item FROM purchases WHERE user_id = ?1 UNION SELECT item FROM play_purchases WHERE user_id = ?1 AND active = 1 ORDER BY item',
  ).bind(me.id).all<{ item: string }>();""")
change('server/src/payments.ts',
       "'SELECT 1 AS x FROM purchases WHERE user_id = ?1 AND (item = ?2 OR item = ?3)'",
       "'SELECT 1 AS x FROM purchases WHERE user_id = ?1 AND item IN (?2, ?3) UNION SELECT 1 AS x FROM play_purchases WHERE user_id = ?1 AND active = 1 AND item IN (?2, ?3)'")
change('server/src/profile.ts', "    env.DB.prepare('DELETE FROM purchases WHERE user_id = ?1').bind(me.id),",
       "    env.DB.prepare('DELETE FROM purchases WHERE user_id = ?1').bind(me.id),\n    env.DB.prepare('UPDATE play_purchases SET user_id = NULL, active = 0 WHERE user_id = ?1').bind(me.id),")
change('src/lib/phoneAuth.ts', 'export const DEMO_CODE', """export async function smsAvailable(): Promise<boolean> {
  if (!apiEnabled) return false;
  return (await api<{ available: boolean }>('/auth/otp/status', { auth: false })).available;
}

export const DEMO_CODE""")
change('src/components/EmailAuth.tsx', "import { StatusBar }", "import { router } from 'expo-router';\nimport { StatusBar }")
change('src/components/EmailAuth.tsx', "import { useRef, useState }", "import { useEffect, useRef, useState }")
change('src/components/EmailAuth.tsx', "import { useSocial }", "import { smsAvailable } from '@/lib/phoneAuth';\nimport { useSocial }")
change('src/components/EmailAuth.tsx', "  const signup = mode === 'signup';", """  const [sms, setSms] = useState(false);
  useEffect(() => {
    let alive = true;
    smsAvailable().then((available) => { if (alive) setSms(available); }).catch(() => {});
    return () => { alive = false; };
  }, []);

  const signup = mode === 'signup';""")
change('src/components/EmailAuth.tsx', '              {legal ? (', """              {sms ? (
                <Pressable accessibilityRole="button" onPress={() => router.push('/auth/phone')} disabled={busy} style={s.forgot}>
                  <Text style={s.forgotTxt}>Telefon raqami orqali kirish</Text>
                </Pressable>
              ) : null}
              {legal ? (""")
change('src/lib/storePolicy.ts', '''/**
 * Google Play only allows selling digital content through Google Play Billing, which is not wired up yet.
 * Until it is, the Android app sells nothing: paid stages show "coming soon" with no prices and no
 * Payme / Click links. Stages the account already owns (restored purchases, learning-center licenses) still open.
 */''', '''/** External checkout and its prices are displayed only outside Android. Android uses PlayCheckout. */''')
change('src/app/paywall.tsx', "import { Icon, type IconName }", "import { PlayCheckout } from '@/components/PlayCheckout';\nimport { Icon, type IconName }")
change('src/app/paywall.tsx', '  // No sales in this build (see storePolicy): show "coming soon" instead of prices and payment methods.', '  // Android uses Google Play prices and checkout instead of the external providers.')
change('src/app/paywall.tsx', "fullMode === 'buy' && !IN_APP_SALES ? 'soon'", "fullMode === 'buy' && !IN_APP_SALES ? 'play'")
change('src/app/paywall.tsx', '    if (!online) return;', '    if (!IN_APP_SALES || !online) return;')
change('src/app/paywall.tsx', """          {mode === 'soon' ? (
            <>
              <Header
                title="Premium tez orada"
                sub="Transkripsiya, ta’rif va audio bilan to‘liq etaplar ilovada tez orada ochiladi"
                icon="crown"
              />
              <Benefits theme={theme} />
              <Btn title="Tushunarli" onPress={close} style={s.cta} />""", """          {mode === 'play' ? (
            <>
              <Header title="Premium etaplar" sub="Transkripsiya, ta’rif va audio" icon="crown" />
              <Benefits theme={theme} />
              <PlayCheckout
                offers={[
                  ...(stageBuyable && stage ? [{ item: stage.id, title: stage.title }] : []),
                  ...(bundleBuyable ? [{ item: 'all:' + lang, title: 'Barcha premium etaplar' }] : []),
                ]}
                onSuccess={purchase}
              />""")
change('src/app/stage/[id].tsx', 'Transkripsiya, ta’rif va audio tez orada ochiladi', 'Transkripsiya, ta’rif va audio')
change('src/app/(tabs)/home.tsx', "IN_APP_SALES ? 'Keyingi etapni oching' : 'Keyingi etap tez orada'", "'Keyingi etapni oching'")
change('src/app/(tabs)/home.tsx', "label={IN_APP_SALES ? 'Premium' : 'Premium · tez orada'}", 'label="Premium"')
change('src/store/AppStore.tsx', '  purchases: string[];', '  purchases: string[];\n  purchaseOwner?: string | null;')
change('src/store/AppStore.tsx', '  purchase: (ids: string[]) => void;', '  purchase: (ids: string[]) => void;\n  setPurchaseAccount: (uid: string | null) => void;\n  syncPurchases: (uid: string, ids: string[]) => void;')
change('src/store/AppStore.tsx', '      purchase: (ids) => update', """      setPurchaseAccount: (uid) => update((s) => s.purchaseOwner === uid ? s : { ...s, purchaseOwner: uid, purchases: [] }),
      syncPurchases: (uid, ids) => update((s) => s.purchaseOwner !== uid || (ids.length === s.purchases.length && ids.every((id) => s.purchases.includes(id))) ? s : { ...s, purchases: ids }),
      purchase: (ids) => update""")
change('src/store/Content.tsx', '{uid ? <PurchaseSync uid={uid} /> : null}', '{apiEnabled && social.ready ? <PurchaseSync uid={uid} /> : null}')
change('src/store/Content.tsx', '''function PurchaseSync({ uid }: { uid: string }) {
  const { ready, purchase } = useApp();
  useEffect(() => {
    if (!ready) return;
    const pull = () =>
      fetchPurchases()
        .then((items) => {
          if (items.length) purchase(items);
        })
        .catch(() => {});''', '''function PurchaseSync({ uid }: { uid: string | null }) {
  const { ready, setPurchaseAccount, syncPurchases } = useApp();
  useEffect(() => {
    if (!ready) return;
    setPurchaseAccount(uid);
    if (!uid) return;
    let current = 0;
    const pull = () => {
      const request = ++current;
      return fetchPurchases()
        .then((items) => {
          if (request === current) syncPurchases(uid, items);
        })
        .catch(() => {});
    };''')
change('src/store/Content.tsx', '''    return () => sub.remove();
  }, [ready, uid, purchase]);''', '''    return () => {
      current++;
      sub.remove();
    };
  }, [ready, uid, setPurchaseAccount, syncPurchases]);''')

for path, content in edits.items():
    path.write_text(content, encoding='utf-8')

for source, dest in {
    'playBilling.ts': 'server/src/playBilling.ts',
    '0006_play_billing.sql': 'server/migrations/0006_play_billing.sql',
    'PlayCheckout.tsx': 'src/components/PlayCheckout.tsx',
    'PlayCheckout.android.tsx': 'src/components/PlayCheckout.android.tsx',
}.items():
    shutil.copyfile(staging / source, root / dest)

path = root / 'app.json'
data = json.loads(path.read_text(encoding='utf-8-sig'))
if 'expo-iap' not in data['expo']['plugins']:
    data['expo']['plugins'].append('expo-iap')
path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
