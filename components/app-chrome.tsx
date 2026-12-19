"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/*
  The public header, footer and WhatsApp button show on every page except
  /admin. Admin gets a clean screen of its own.
*/
export default function AppChrome({
  header,
  footer,
  whatsapp,
  children,
}: {
  header: ReactNode;
  footer: ReactNode;
  whatsapp: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");

  if (isAdmin) {
    return <div className="flex min-h-screen flex-col">{children}</div>;
  }

  return (
    <>
      {header}
      <main className="flex-1">{children}</main>
      {footer}
      {whatsapp}
    </>
  );
}
