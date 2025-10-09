import { createContext, useContext } from "react";

const SLDContext = createContext();

export function useSLDContext() {
  return useContext(SLDContext);
}

export function SLDProvider({ children, value }) {
  return <SLDContext.Provider value={value}>{children}</SLDContext.Provider>;
}
