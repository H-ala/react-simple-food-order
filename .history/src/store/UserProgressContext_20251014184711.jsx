import { createContext } from "react";

const UserProgressContext = createContext({
  progress: "", // "cart", "checkout"
  showCart: () => {},
  hideCart: () => {},
  showCheckout: () => {},
  showCheckout: () => {},
});
