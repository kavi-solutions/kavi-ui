import type { ReactNode } from "react";
import { type ButtonSize, type ButtonVariant } from "./Button.js";
export type GoogleSignInButtonClassNames = {
    root?: string;
    icon?: string;
    label?: string;
    spinner?: string;
};
export type GoogleSignInButtonProps = {
    /** Base URL of the service API. Use "" for same-origin (/api). */
    apiBaseUrl: string;
    /** Where Better Auth returns after the Google callback. */
    callbackURL: string;
    errorCallbackURL?: string;
    label?: string;
    loadingLabel?: string;
    variant?: ButtonVariant;
    size?: ButtonSize;
    className?: string;
    classNames?: GoogleSignInButtonClassNames;
    /** Custom leading slot. Pass null to hide the default Google mark. */
    icon?: ReactNode;
    disabled?: boolean;
    onStart?: () => void;
    onRedirect?: (url: string) => void;
    onError?: (message: string) => void;
};
export declare function GoogleMark({ className }: {
    className?: string;
}): import("react").JSX.Element;
/**
 * "Continue with Google" button using Kavi's Better Auth backend.
 * Fully customizable: variant/size/className/classNames slots/custom icon/labels.
 */
export declare function GoogleSignInButton({ apiBaseUrl, callbackURL, errorCallbackURL, label, loadingLabel, variant, size, className, classNames, icon, disabled, onStart, onRedirect, onError, }: GoogleSignInButtonProps): import("react").JSX.Element;
