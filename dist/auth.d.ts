export type StartGoogleSignInInput = {
    /** Base URL of the service API. Use "" for same-origin (/api). */
    apiBaseUrl: string;
    /** Where Better Auth returns after the Google callback. */
    callbackURL: string;
    /** Optional separate URL for cancelled/failed OAuth redirects. */
    errorCallbackURL?: string;
    fetchImpl?: typeof fetch;
};
/**
 * Starts the Better Auth Google OAuth flow without pulling in a client SDK.
 * Returns the provider redirect URL. The caller decides whether to navigate.
 */
export declare function startGoogleSignIn({ apiBaseUrl, callbackURL, errorCallbackURL, fetchImpl, }: StartGoogleSignInInput): Promise<string>;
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
export declare function useGoogleSignIn(options: UseGoogleSignInOptions): UseGoogleSignInResult;
