"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";

type InquireModalContextValue = {
  isOpen: boolean;
  open: () => void;
  close: () => void;
};

const InquireModalContext = createContext<InquireModalContextValue | null>(
  null
);

export function InquireModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const lastFocused = useRef<HTMLElement | null>(null);

  const open = useCallback(() => {
    lastFocused.current = document.activeElement as HTMLElement | null;
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    lastFocused.current?.focus();
  }, []);

  const value = useMemo(() => ({ isOpen, open, close }), [isOpen, open, close]);

  return (
    <InquireModalContext.Provider value={value}>
      {children}
    </InquireModalContext.Provider>
  );
}

export function useInquireModal() {
  const ctx = useContext(InquireModalContext);
  if (!ctx) {
    throw new Error("useInquireModal must be used within InquireModalProvider");
  }
  return ctx;
}
