export default function Button({ children, textOnly, className }) {
  let cssClassess = textOnly ? "text-button" : "button";
  cssClassess += " " + className;
  return <button className={cssClassess}>{children}</button>;
}
