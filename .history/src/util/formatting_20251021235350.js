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
  return currencyFormatter.format(value).replace("ریال", "تومان");
}

export function farsiNum(value) {
  const persianNumber = new Intl.NumberFormat("fa-IR").format(number);
  return persianNumber;
}
