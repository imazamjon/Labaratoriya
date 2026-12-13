import { router } from 'expo-router';
import { ErrorCode, getAvailablePurchases, useIAP, type Purchase } from 'expo-iap';
import { useEffect, useRef, useState } from 'react';
import { Text, View } from 'react-native';

import { Btn } from '@/components/ui';
import { api, apiEnabled, currentSession } from '@/lib/api';
import { fetchPurchases } from '@/lib/payments';
import { useColors } from '@/store/Theme';
import { useSocial } from '@/store/Social';
import type { PlayCheckoutProps } from './PlayCheckout';

type Catalog = { accountId: string; products: { id: string; item: string }[] };
type Verify = { state: 'pending' } | { state: 'active'; item: string };
const errorText = (error: unknown) => error instanceof Error ? error.message : 'Google Play bilan bog‘lanib bo‘lmadi';

export function PlayCheckout(props: PlayCheckoutProps) {
  const { uid, signedIn } = useSocial();
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const c = useColors();
  useEffect(() => {
    if (!uid || !apiEnabled) return;
    let alive = true;
    api<Catalog>('/payments/play/catalog').then((data) => {
      if (alive) setCatalog(data);
    }).catch(() => {});
    return () => { alive = false; };
  }, [uid]);
  if (!signedIn) return <Btn title="Xarid uchun hisobga kiring" onPress={() => router.push('/auth/email')} />;
  if (!catalog?.products.length || !uid) return <Text style={{ color: c.muted }}>Google Play to‘lovi hozircha mavjud emas.</Text>;
  return <ConnectedCheckout key={uid} {...props} catalog={catalog} uid={uid} />;
}

function ConnectedCheckout({ catalog, offers, onSuccess, uid }: PlayCheckoutProps & { catalog: Catalog; uid: string }) {
  const c = useColors();
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const validating = useRef(new Map<string, Promise<boolean>>());

  function verify(purchase: Purchase): Promise<boolean> {
    const token = purchase.purchaseToken;
    if (!token || !catalog.products.some((p) => p.id === purchase.productId) || currentSession()?.userId !== uid) {
      return Promise.resolve(false);
    }
    const existing = validating.current.get(token);
    if (existing) return existing;
    const request = (async () => {
      const verified = await api<Verify>('/payments/play/verify', { method: 'POST', body: { productId: purchase.productId, purchaseToken: token } });
      if (currentSession()?.userId !== uid) return false;
      if (verified.state === 'pending') {
        setNote('To‘lov tasdiqlanishi kutilmoqda');
        return false;
      }
      onSuccess([verified.item]);
      setNote('Xarid tasdiqlandi');
      return true;
    })().finally(() => validating.current.delete(token));
    validating.current.set(token, request);
    return request;
  }

  const { connected, products, fetchProducts, requestPurchase, reconnect } = useIAP({
    onPurchaseSuccess: (purchase) => {
      void verify(purchase).catch((error) => setNote(errorText(error))).finally(() => setBusy(false));
    },
    onPurchaseError: (error) => {
      if (error.code !== ErrorCode.UserCancelled) setNote('Xarid yakunlanmadi. Qayta urinib ko‘ring.');
      setBusy(false);
    },
    onError: () => { setNote('Google Play bilan bog‘lanib bo‘lmadi'); setBusy(false); },
  });

  useEffect(() => {
    if (connected) void fetchProducts({ skus: catalog.products.map((p) => p.id), type: 'in-app' });
  }, [catalog, connected, fetchProducts]);

  async function restore() {
    if (busy) return;
    setBusy(true);
    setNote('');
    try {
      if (!connected && !await reconnect()) throw new Error('Google Play bilan bog‘lanib bo‘lmadi');
      const results = await Promise.allSettled((await getAvailablePurchases()).map(verify));
      const items = await fetchPurchases();
      if (currentSession()?.userId !== uid) return;
      if (items.length) onSuccess(items);
      setNote(results.some((r) => r.status === 'rejected') ? 'Ayrim xaridlar tiklanmadi. Xarid qilingan ZehnUp hisobiga kiring.' :
        items.length ? 'Xaridlar tiklandi' : 'Bu hisobda xarid topilmadi');
    } catch (error) {
      setNote(errorText(error));
    } finally {
      setBusy(false);
    }
  }

  async function buy(sku: string, offerToken?: string) {
    if (busy || currentSession()?.userId !== uid) return;
    setBusy(true);
    setNote('');
    try {
      await requestPurchase({ type: 'in-app', request: { google: { skus: [sku], obfuscatedAccountId: catalog.accountId, offerToken } } });
    } catch (error) {
      setBusy(false);
      if ((error as { code?: string })?.code !== ErrorCode.UserCancelled) setNote(errorText(error));
    }
  }

  return <View style={{ gap: 10 }}>
    {offers.map(({ item, title }) => {
      const sku = catalog.products.find((p) => p.item === item);
      const product = products.find((p) => p.id === sku?.id && p.platform === 'android');
      if (!product || product.platform !== 'android') return null;
      const option = product.oneTimePurchaseOfferDetailsAndroid?.find((offer) => !offer.offerId);
      const price = option?.formattedPrice ?? product.displayPrice;
      return <Btn key={item} title={title + ' · ' + price} disabled={busy} onPress={() => void buy(product.id, option?.offerToken)} />;
    })}
    <Btn title="Google Play xaridlarini tiklash" disabled={busy} onPress={() => void restore()} />
    {note ? <Text accessibilityRole="alert" style={{ color: c.muted }}>{note}</Text> : null}
  </View>;
}
