export function formatPrice(val: number): string {
  return `${Math.round(val).toLocaleString('fa-IR')} تومان`;
}

export function formatFaNumber(val: number): string {
  return val.toLocaleString('fa-IR');
}
