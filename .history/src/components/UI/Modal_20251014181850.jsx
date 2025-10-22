import { createPortal } from "react-dom";
import { useRef, useEffect } from "react";

export default function Modal({ children, open, clasName = "" }) {
  const dialog = useRef();
  useEffect(() => {
    if (open) {
      dialog.current.showModal();
    } else {
      dialog.current.close();
    }
  }, [open]);
  return createPortal(
    <dialog ref={dialog} className={`modal ${clasName}`}>
      {children}
    </dialog>,
    document.getElementById("modal")
  );
}
