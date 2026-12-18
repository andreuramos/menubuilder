/** Formats an amount for display: "600 g", "0.5 l", or just "2" for countable items. */
export function formatQuantity(quantity: number, unit: string): string {
  const amount = Number.isInteger(quantity) ? String(quantity) : String(Math.round(quantity * 100) / 100);
  return unit === "unit" ? amount : `${amount} ${unit}`;
}

export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
