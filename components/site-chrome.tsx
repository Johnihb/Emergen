"use client";

import { usePathname } from "next/navigation";
import type { ComponentProps, ReactNode } from "react";
import Navbar from "./Navbar";

type Session = ComponentProps<typeof Navbar>["session"];

const bareRoutes = [
  "/",
  "/sign-in",
  "/dashboard",
  "/map",
  "/contacts",
  "/assistant",
  "/settings",
  "/notification",
  "/terms&condition",
];

function usesOwnChrome(pathname: string) {
  return bareRoutes.some((route) =>
    route === "/" ? pathname === "/" : pathname === route || pathname.startsWith(`${route}/`),
  );
}

export default function SiteChrome({
  session,
  children,
}: {
  session: Session;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const bare = usesOwnChrome(pathname);

  return (
    <>
      {!bare && <Navbar session={session} />}
      <div className={bare ? undefined : "pt-[72px]"}>{children}</div>
    </>
  );
}
