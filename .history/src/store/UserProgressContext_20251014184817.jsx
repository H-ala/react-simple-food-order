import { createContext } from "react";

const UserProgressContext = createContext({
  progress: "", // "cart", "checkout"
  showCart: () => {},
  hideCart: () => {},
  showCheckout: () => {},
  showCheckout: () => {},
});

export function UserProgressContextProvider() {
  return <UserProgressContext.Provider></UserProgressContext.Provider>;
}

export default UserProgressContext;
