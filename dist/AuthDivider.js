import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from "./cn.js";
/** "or" divider between social and email sign-in, fully customizable by slots. */
export function AuthDivider({ label = "or continue with email", className, lineClassName, labelClassName, }) {
    return (_jsxs("div", { className: cn("my-5 flex items-center gap-3", className), role: "separator", children: [_jsx("span", { className: cn("h-px flex-1 bg-border", lineClassName) }), _jsx("span", { className: cn("text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground", labelClassName), children: label }), _jsx("span", { className: cn("h-px flex-1 bg-border", lineClassName) })] }));
}
