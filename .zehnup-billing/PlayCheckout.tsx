export type PlayCheckoutProps = {
  offers: { item: string; title: string }[];
  onSuccess: (items: string[]) => void;
};

export function PlayCheckout(_props: PlayCheckoutProps) {
  return null;
}
