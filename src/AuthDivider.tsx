import type { ReactNode } from "react";

import { cn } from "./cn.js";

export type AuthDividerProps = {
  label?: string;
  className?: string;
  lineClassName?: string;
  labelClassName?: string;
  children?: ReactNode;
};

/** "or" divider between social and email sign-in, fully customizable by slots. */
export function AuthDivider({
  label = "or continue with email",
  className,
  lineClassName,
  labelClassName,
}: AuthDividerProps) {
  return (
    <div className={cn("my-5 flex items-center gap-3", className)} role="separator">
      <span className={cn("h-px flex-1 bg-border", lineClassName)} />
      <span
        className={cn(
          "text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground",
          labelClassName,
        )}
      >
        {label}
      </span>
      <span className={cn("h-px flex-1 bg-border", lineClassName)} />
    </div>
  );
}
