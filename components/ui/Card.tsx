import { HTMLAttributes } from "react";

export function Card({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`layer-card rounded-[24px] border border-white/90 bg-card p-5 ${className}`}
      {...props}
    />
  );
}
