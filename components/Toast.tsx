"use client";

import { CheckIcon } from "./Icons";

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 px-4"
    >
      <div className="flex items-center gap-2 rounded-md border border-accent-green bg-accent-green-soft px-4 py-2.5 text-sm font-semibold text-ink whitespace-nowrap">
        <CheckIcon className="h-4 w-4 shrink-0 text-accent-green" />
        <span>{message}</span>
      </div>
    </div>
  );
}
