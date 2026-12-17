import type { ReactNode } from "react";
export type AuthDividerProps = {
    label?: string;
    className?: string;
    lineClassName?: string;
    labelClassName?: string;
    children?: ReactNode;
};
/** "or" divider between social and email sign-in, fully customizable by slots. */
export declare function AuthDivider({ label, className, lineClassName, labelClassName, }: AuthDividerProps): import("react").JSX.Element;
