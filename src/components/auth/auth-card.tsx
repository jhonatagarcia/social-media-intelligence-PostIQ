import Link from "next/link";
import type { Route } from "next";
import type { ReactNode } from "react";

import { Logo } from "@/components/layout/logo";

interface AuthCardProps {
  title: string;
  description: string;
  footerLabel: string;
  footerHref: Route;
  footerLinkText: string;
  children: ReactNode;
}

export function AuthCard({
  title,
  description,
  footerLabel,
  footerHref,
  footerLinkText,
  children
}: AuthCardProps) {
  return (
    <div className="panel w-full max-w-md p-8">
      <Logo />
      <div className="mt-8 space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-ink-950">
          {title}
        </h1>
        <p className="text-sm leading-6 text-slate-600">{description}</p>
      </div>
      <div className="mt-8">{children}</div>
      <p className="mt-6 text-sm text-slate-500">
        {footerLabel}{" "}
        <Link href={footerHref} className="font-semibold text-ink-950">
          {footerLinkText}
        </Link>
      </p>
    </div>
  );
}
