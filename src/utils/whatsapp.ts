import { siteConfig } from '../data/siteConfig';
import type { Product } from '../data/products';

export interface CartItem {
  product: Product;
  sizeWeight: string;
  quantity: number;
}

export function buildWhatsAppOrderMessage(
  items: CartItem[],
  note?: string,
): string {
  const lines: string[] = [];
  lines.push('Hello KAXXO,');
  lines.push('');
  lines.push('I want to order:');
  lines.push('');

  items.forEach((item, idx) => {
    lines.push(`${idx + 1}. ${item.product.name}`);
    lines.push(`   Product: ${item.product.name}`);
    lines.push(`   Weight: ${item.sizeWeight}`);
    lines.push(`   Quantity: ${item.quantity}`);
    lines.push('');
  });

  const total = items.reduce(
    (sum, item) =>
      sum +
      item.quantity *
        (item.product.sizes.find((s) => s.weight === item.sizeWeight)?.price ??
          0),
    0,
  );
  lines.push(`Estimated Total: ${siteConfig.currency}${total}`);
  if (note) {
    lines.push('');
    lines.push(`Note: ${note}`);
  }
  lines.push('');
  lines.push('Please share payment details.');
  return lines.join('\n');
}

export function buildProductWhatsAppMessage(
  product: Product,
  sizeWeight: string,
  quantity: number,
): string {
  return buildWhatsAppOrderMessage([
    { product, sizeWeight, quantity },
  ]);
}

export function openWhatsApp(message: string) {
  const url = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    message,
  )}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

export function formatPrice(amount: number): string {
  return `${siteConfig.currency}${amount.toLocaleString('en-IN')}`;
}
