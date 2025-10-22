import { useContext } from "react";
import Modal from "./UI/Modal.jsx";
import CartContext from "../store/CartContext.jx";

export default function Checkout() {
  const cartCtx = useContext(CartContext);
  return (
    <Modal>
      <form>
        <h2>Checkout</h2>
        <p>Total Amount: </p>
      </form>
    </Modal>
  );
}
