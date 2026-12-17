"use client";

import type { ReactNode } from "react";

import { Button, buttonClassName, type ButtonSize, type ButtonVariant } from "./Button.js";
import { cn } from "./cn.js";
import { useGoogleSignIn } from "./auth.js";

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

export function GoogleMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("h-4 w-4", className)}>
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.87-3c-1.07.72-2.45 1.15-4.08 1.15-3.13 0-5.79-2.11-6.74-4.96H1.29v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.26 14.28a7.2 7.2 0 0 1 0-4.56V6.63H1.29a12 12 0 0 0 0 10.74l3.97-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.81l3.42-3.42C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.63l3.97 3.09C6.21 6.86 8.87 4.75 12 4.75Z"
      />
    </svg>
  );
}

function Spinner({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("h-4 w-4 animate-spin", className)}>
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
      <path d="M21 12a9 9 0 0 0-9-9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/**
 * "Continue with Google" button using Kavi's Better Auth backend.
 * Fully customizable: variant/size/className/classNames slots/custom icon/labels.
 */
export function GoogleSignInButton({
  apiBaseUrl,
  callbackURL,
  errorCallbackURL,
  label = "Continue with Google",
  loadingLabel = "Redirecting to Google...",
  variant = "outline",
  size = "lg",
  className,
  classNames,
  icon,
  disabled = false,
  onStart,
  onRedirect,
  onError,
}: GoogleSignInButtonProps) {
  const { signIn, loading } = useGoogleSignIn({
    apiBaseUrl,
    callbackURL,
    errorCallbackURL,
    onStart,
    onRedirect,
    onError,
  });

  const rootClass = cn(
    buttonClassName({ variant, size }),
    "w-full",
    className,
    classNames?.root,
  );

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={rootClass}
      disabled={disabled || loading}
      aria-busy={loading}
      onClick={() => void signIn()}
    >
      {loading ? (
        <Spinner className={classNames?.spinner} />
      ) : icon !== null ? (
        icon ?? <GoogleMark className={classNames?.icon} />
      ) : null}
      <span className={classNames?.label}>{loading ? loadingLabel : label}</span>
    </Button>
  );
}
