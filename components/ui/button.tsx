import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export function Button({ children, className, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center rounded-2xl bg-[#D4A373] px-6 py-3 text-[#5A3E36] font-semibold hover:bg-[#D97B29] hover:text-[#FFF7E6] transition-colors duration-200",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
