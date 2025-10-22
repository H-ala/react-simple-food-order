import Modal from "./UI/Modal.jsx";
import CartContext from "../store/CartContext.jsx";

export default function Cart() {
  return (
    <Modal clasName="cart">
      <h2>Your Cart</h2>
      <ul></ul>
    </Modal>
  );
}
