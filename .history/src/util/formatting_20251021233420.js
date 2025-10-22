// export const currencyFormatter = new Intl.NumberFormat("en-US", {
//   style: "currency",
//   currency: "USD",
// });

export const currencyFormatter = (value) =>
  new Intl.NumberFormat("fa-IR").format(value) + " تومان";

// مثال:
console.log(currencyFormatter(450000)); // ۴۵۰٬۰۰۰ تومان
