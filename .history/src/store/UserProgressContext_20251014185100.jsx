import { createContext, useState } from "react";

const UserProgressContext = createContext({
  progress: "", // "cart", "checkout"
  showCart: () => {},
  hideCart: () => {},
  showCheckout: () => {},
  showCheckout: () => {},
});

export function UserProgressContextProvider({ children }) {
  const [userProgress, setUserProgress] = useState("");
  function showCart() {
    setUserProgress("cart");
  }
  function showCart() {
    setUserProgress("cart");
  }
  function showCart() {
    setUserProgress("cart");
  }
  function showCart() {
    setUserProgress("cart");
  }
  return (
    <UserProgressContext.Provider>{children}</UserProgressContext.Provider>
  );
}

export default UserProgressContext;
