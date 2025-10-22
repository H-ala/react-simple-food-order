export default function Button({ children, textOnly }) {
  const cssClassess = textOnly;
  return <button>{children}</button>;
}
