import Modal from "./UI/Modal.jsx";
import CartContext from "../store/CartContext.jsx";
import { useContext } from "react";

export default function Cart() {
  return (
    <Modal clasName="cart">
      <h2>Your Cart</h2>
      <ul></ul>
    </Modal>
  );
}
