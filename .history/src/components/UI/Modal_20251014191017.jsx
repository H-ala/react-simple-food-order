import { createPortal } from "react-dom";
import { useRef, useEffect } from "react";

export default function Modal({ children, open, clasName =}) {
  const dialog = useRef();
  const modal = dialog.current;
  useEffect(() => {
    if (open) {
      modal.showModal();
    } 

    return ()=>{
        modal.close();
    }
  }, [open]);
  return createPortal(
    <dialog ref={dialog} className={`modal ${clasName}`}>
      {children}
    </dialog>,
    document.getElementById("modal")
  );
}
