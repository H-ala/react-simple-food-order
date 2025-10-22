// export const currencyFormatter = new Intl.NumberFormat("en-US", {
//   style: "currency",
//   currency: "USD",
// });

export const currencyFormatter = new Intl.NumberFormat("fa-IR", {
  style: "currency",
  currency: "IRR",
  maximumFractionDigits: 0, // حذف اعشار
});

// استفاده:
const tomanValue = 450000 * 10; // چون 1 تومان = 10 ریال
console.log(currencyFormatter.format(tomanValue)); // ‎﷼۴٬۵۰۰٬۰۰۰

