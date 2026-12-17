import { type ButtonHTMLAttributes } from "react";
export type ButtonVariant = "default" | "secondary" | "outline" | "ghost" | "destructive" | "link";
export type ButtonSize = "sm" | "md" | "lg" | "icon";
export type ButtonStyleProps = {
    variant?: ButtonVariant;
    size?: ButtonSize;
    className?: string;
};
/**
 * Returns the class string for the given variant/size so links or custom
 * elements can reuse the exact button look without rendering <button>.
 */
export declare function buttonClassName({ variant, size, className, }?: ButtonStyleProps): string;
export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & ButtonStyleProps;
export declare const Button: import("react").ForwardRefExoticComponent<ButtonHTMLAttributes<HTMLButtonElement> & ButtonStyleProps & import("react").RefAttributes<HTMLButtonElement>>;
