import { createContext, useState } from "react";

const UserProgressContext = createContext({
  progress: "", // "cart", "checkout"
  showCart: () => {},
  hideCart: () => {},
  showCheckout: () => {},
  showCheckout: () => {},
});

export function UserProgressContextProvider({ children }) {
  const [progress, setProgress] = useState("");
  return (
    <UserProgressContext.Provider>{children}</UserProgressContext.Provider>
  );
}

export default UserProgressContext;
