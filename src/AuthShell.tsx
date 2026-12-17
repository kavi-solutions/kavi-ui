import type { ReactNode } from "react";

import { cn } from "./cn.js";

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

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary">
      <path
        d="m9 12.5 2 2 4-4.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 shrink-0 text-primary">
      <path
        d="M12 3 5 6v5c0 4.5 2.9 8.1 7 10 4.1-1.9 7-5.5 7-10V6l-7-3Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="m9 12 2 2 4-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Two-column authentication layout with fully replaceable slots. Every block
 * accepts a custom class via `classNames`; brand/actions/footer links are
 * passed as nodes so the shell works with any router (Next Link, plain anchors).
 */
export function AuthShell({
  backLink,
  brand,
  mobileBrand,
  headerActions,
  leftBadge = "Unified access",
  leftTitle,
  leftDescription,
  leftBullets = [],
  trustTitle,
  trustDescription,
  footerExtra,
  asideFooter,
  rightFooter,
  children,
  className,
  classNames = {},
}: AuthShellProps) {
  return (
    <div
      className={cn(
        "grid min-h-screen bg-background text-foreground lg:grid-cols-[1.02fr_1fr]",
        className,
        classNames.root,
      )}
    >
      <aside
        className={cn(
          "dark relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#312e81] p-10 text-white lg:flex xl:p-14",
          classNames.aside,
        )}
      >
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />

        <div className={cn("relative z-10 flex flex-col gap-10", classNames.asideContent)}>
          {brand ? <div className={classNames.brand}>{brand}</div> : null}
          <div className="max-w-lg space-y-5">
            {leftBadge ? (
              <div
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-indigo-200",
                  classNames.badge,
                )}
              >
                <ShieldIcon />
                {leftBadge}
              </div>
            ) : null}
            <h1
              className={cn(
                "text-4xl font-bold leading-tight tracking-tight text-white",
                classNames.title,
              )}
            >
              {leftTitle}
            </h1>
            {leftDescription ? (
              <p
                className={cn(
                  "text-base leading-relaxed text-slate-300",
                  classNames.description,
                )}
              >
                {leftDescription}
              </p>
            ) : null}
            {leftBullets.length > 0 ? (
              <ul className={cn("space-y-3 pt-1 text-sm text-slate-200", classNames.bullets)}>
                {leftBullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <CheckIcon />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>

        <div className="relative z-10 space-y-4">
          {trustTitle ? (
            <div
              className={cn(
                "rounded-xl border border-white/10 bg-white/5 p-4",
                classNames.trust,
              )}
            >
              <p className="flex items-center gap-2 text-sm font-semibold text-white">
                <ShieldIcon />
                {trustTitle}
              </p>
              {trustDescription ? (
                <p className="mt-1 text-xs text-slate-300">{trustDescription}</p>
              ) : null}
            </div>
          ) : null}
          {asideFooter ?? (rightFooter ? <p className="text-xs text-slate-400">{rightFooter}</p> : null)}
        </div>
      </aside>

      <section className="flex min-h-screen flex-col bg-background">
        <header
          className={cn(
            "flex items-center justify-between gap-3 px-5 py-4 sm:px-8",
            classNames.header,
          )}
        >
          {backLink ? <div className={classNames.back}>{backLink}</div> : <span />}
          <div className={cn("flex items-center gap-2", classNames.actions)}>
            {mobileBrand ? (
              <div className={cn("lg:hidden", classNames.mobileBrand)}>{mobileBrand}</div>
            ) : null}
            {headerActions}
          </div>
        </header>

        <div className="flex flex-1 items-center justify-center px-5 py-6 sm:px-8">
          <div className={cn("w-full max-w-md", classNames.content)}>
            <div className={classNames.children}>{children}</div>
          </div>
        </div>

        <footer
          className={cn(
            "flex flex-col items-center gap-3 px-5 pb-6 text-center text-xs text-muted-foreground sm:px-8",
            classNames.footer,
          )}
        >
          {footerExtra ? (
            <div className={cn("flex justify-center", classNames.footerExtra)}>
              {footerExtra}
            </div>
          ) : null}
          {rightFooter ? (
            <p className={classNames.rightFooter}>{rightFooter}</p>
          ) : null}
        </footer>
      </section>
    </div>
  );
}
