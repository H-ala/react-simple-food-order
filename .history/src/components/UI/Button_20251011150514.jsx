export default function Button({ children, textOnly }) {
  const cssClassess = textOnly ? "text-button" : "button";
  return <button>{children}</button>;
}
