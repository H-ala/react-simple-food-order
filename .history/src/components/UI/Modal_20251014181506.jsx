import { createPortal } from "react-dom";
import { useRef, useEffect } from "react";

export default function Modal({ children, open }) {
  const dialog = useRef();
  return createPortal(
    <dialog ref={dialog} >{children}</dialog>,
    document.getElementById("modal")
  );
}
