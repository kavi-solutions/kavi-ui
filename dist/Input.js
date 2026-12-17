import { jsx as _jsx } from "react/jsx-runtime";
import { forwardRef } from "react";
import { cn } from "./cn.js";
export const Input = forwardRef(function Input({ className, ...props }, ref) {
    return (_jsx("input", { ref: ref, className: cn("flex h-11 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-50", className), ...props }));
});
export function Label({ className, ...props }) {
    return (_jsx("label", { className: cn("mb-2 block text-sm font-medium text-foreground", className), ...props }));
}
