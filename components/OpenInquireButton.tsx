"use client";

import { useInquireModal } from "./InquireModalContext";

export default function OpenInquireButton({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) {
  const { open } = useInquireModal();
  return (
    <button type="button" className={className} onClick={open}>
      {children}
    </button>
  );
}
