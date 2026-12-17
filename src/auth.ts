"use client";

import { useCallback, useRef, useState } from "react";

export type StartGoogleSignInInput = {
  /** Base URL of the service API. Use "" for same-origin (/api). */
  apiBaseUrl: string;
  /** Where Better Auth returns after the Google callback. */
  callbackURL: string;
  /** Optional separate URL for cancelled/failed OAuth redirects. */
  errorCallbackURL?: string;
  fetchImpl?: typeof fetch;
};

function errorMessage(body: unknown, fallback: string): string {
  if (body && typeof body === "object") {
    const record = body as { message?: unknown; error?: unknown };
    const message = record.message ?? record.error;
    if (typeof message === "string" && message.trim()) {
      if (/provider not found/i.test(message)) {
        return "Google sign-in is not configured on the server";
      }
      return message;
    }
  }
  return fallback;
}

/**
 * Starts the Better Auth Google OAuth flow without pulling in a client SDK.
 * Returns the provider redirect URL. The caller decides whether to navigate.
 */
export async function startGoogleSignIn({
  apiBaseUrl,
  callbackURL,
  errorCallbackURL,
  fetchImpl,
}: StartGoogleSignInInput): Promise<string> {
  const base = apiBaseUrl.replace(/\/+$/, "");
  const doFetch = fetchImpl ?? fetch;

  const response = await doFetch(`${base}/api/auth/sign-in/social`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      provider: "google",
      callbackURL,
      ...(errorCallbackURL ? { errorCallbackURL } : {}),
    }),
  });

  let data: unknown = null;
  try {
    data = await response.json();
  } catch {
    // non-json error body
  }

  if (!response.ok) {
    throw new Error(errorMessage(data, `Google sign-in failed (${response.status})`));
  }

  const record = (data ?? {}) as { url?: unknown; redirect?: unknown; message?: unknown };
  const url =
    typeof record.url === "string"
      ? record.url
      : typeof record.redirect === "string"
        ? record.redirect
        : null;

  if (!url) {
    throw new Error(errorMessage(data, "Google sign-in did not return a redirect URL"));
  }

  return url;
}

export type UseGoogleSignInOptions = Omit<StartGoogleSignInInput, "fetchImpl"> & {
  onStart?: () => void;
  onRedirect?: (url: string) => void;
  onError?: (message: string) => void;
};

export type UseGoogleSignInResult = {
  signIn: () => Promise<void>;
  loading: boolean;
  error: string | null;
  clearError: () => void;
};

/**
 * Hook variant for custom buttons. Uses the same flow as GoogleSignInButton;
 * customize the trigger UI however you like.
 */
export function useGoogleSignIn(options: UseGoogleSignInOptions): UseGoogleSignInResult {
  const {
    apiBaseUrl,
    callbackURL,
    errorCallbackURL,
    onStart,
    onRedirect,
    onError,
  } = options;
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inFlight = useRef(false);

  const signIn = useCallback(async () => {
    if (inFlight.current) return;
    inFlight.current = true;
    setLoading(true);
    setError(null);
    onStart?.();
    try {
      const url = await startGoogleSignIn({
        apiBaseUrl,
        callbackURL,
        errorCallbackURL,
      });
      onRedirect?.(url);
      window.location.assign(url);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Google sign-in failed";
      setError(message);
      onError?.(message);
      inFlight.current = false;
      setLoading(false);
    }
  }, [apiBaseUrl, callbackURL, errorCallbackURL, onStart, onRedirect, onError]);

  return {
    signIn,
    loading,
    error,
    clearError: () => setError(null),
  };
}
