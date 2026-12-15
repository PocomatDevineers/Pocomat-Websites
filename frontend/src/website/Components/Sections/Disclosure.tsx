"use client";
import {
  cloneElement,
  createContext,
  useContext,
  useState,
  type ReactNode,
  type ReactElement,
  type MouseEvent,
} from "react";
const DisclosureContext = createContext({
  active: "",
  setActive: (_id: string) => {},
});
export function DisclosureProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState("");
  return (
    <DisclosureContext.Provider value={{ active, setActive }}>
      {children}
    </DisclosureContext.Provider>
  );
}
export function Disclosure({
  id,
  closed,
  opened,
}: {
  id: string;
  closed: ReactNode;
  opened: ReactNode;
}) {
  const { active, setActive } = useContext(DisclosureContext);
  const child = (active === id ? opened : closed) as ReactElement<{
    onClick: (e: MouseEvent) => void;
  }>;
  return cloneElement(child, {
    onClick: (e) => {
      if ((e.target as Element).closest("button"))
        setActive(active === id ? "" : id);
    },
  });
}
