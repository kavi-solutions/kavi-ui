import type { ReactNode } from "react";
export type AuthShellClassNames = {
    root?: string;
    aside?: string;
    asideContent?: string;
    badge?: string;
    title?: string;
    description?: string;
    bullets?: string;
    trust?: string;
    brand?: string;
    header?: string;
    mobileBrand?: string;
    back?: string;
    actions?: string;
    content?: string;
    children?: string;
    footer?: string;
    footerExtra?: string;
    rightFooter?: string;
};
export type AuthShellProps = {
    /** Consumer-provided link node rendered in the top bar (framework-agnostic). */
    backLink?: ReactNode;
    brand?: ReactNode;
    mobileBrand?: ReactNode;
    headerActions?: ReactNode;
    leftBadge?: string;
    leftTitle: string;
    leftDescription?: string;
    leftBullets?: string[];
    trustTitle?: string;
    trustDescription?: string;
    footerExtra?: ReactNode;
    asideFooter?: ReactNode;
    rightFooter?: string;
    children: ReactNode;
    className?: string;
    classNames?: AuthShellClassNames;
};
/**
 * Two-column authentication layout with fully replaceable slots. Every block
 * accepts a custom class via `classNames`; brand/actions/footer links are
 * passed as nodes so the shell works with any router (Next Link, plain anchors).
 */
export declare function AuthShell({ backLink, brand, mobileBrand, headerActions, leftBadge, leftTitle, leftDescription, leftBullets, trustTitle, trustDescription, footerExtra, asideFooter, rightFooter, children, className, classNames, }: AuthShellProps): import("react").JSX.Element;
