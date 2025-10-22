// export const currencyFormatter = new Intl.NumberFormat("en-US", {
//   style: "currency",
//   currency: "USD",
// });

export const currencyFormatter = new Intl.NumberFormat("fa-IR", {
  style: "currency",
  currency: "IRR",
  maximumFractionDigits: 0, // حذف اعشار
});

// برای استفاده به تومان:
export function formatToman(value) {
  return currencyFormatter.format(value * 10).replace("ریال", "تومان");
}
