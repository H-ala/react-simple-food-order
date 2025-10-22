import { formatToman, farsiNum } from "../util/formatting.js";

export default function CartItem({
  name,
  quantity,
  price,
  onIncrease,
  onDecrease,
}) {
  return (
    <li className="cart-item">
      <p>
        {name} - {farsiNum(quantity)}  x  {formatToman(price)}
      </p>
      <p className="cart-item-actions">
        <button onClick={onIncrease}>+</button>
        <span>{farsiNum(quantity)}</span>
        <button onClick={onDecrease}>-</button>
      </p>
    </li>
  );
}
