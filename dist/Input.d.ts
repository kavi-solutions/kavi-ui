import { type InputHTMLAttributes, type LabelHTMLAttributes } from "react";
export type InputProps = InputHTMLAttributes<HTMLInputElement>;
export declare const Input: import("react").ForwardRefExoticComponent<InputProps & import("react").RefAttributes<HTMLInputElement>>;
export type LabelProps = LabelHTMLAttributes<HTMLLabelElement>;
export declare function Label({ className, ...props }: LabelProps): import("react").JSX.Element;
