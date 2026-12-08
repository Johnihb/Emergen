"use client";

import { usePathname } from "next/navigation";
import type { ComponentProps, ReactNode } from "react";
import Navbar from "./Navbar";

type Session = ComponentProps<typeof Navbar>["session"];

export default function SiteChrome({
  session,
  children,
}: {
  session: Session;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const bare = pathname === "/" || pathname === "/sign-in";

  return (
    <>
      {!bare && <Navbar session={session} />}
      <div className={bare ? undefined : "pt-[72px]"}>{children}</div>
    </>
  );
}
