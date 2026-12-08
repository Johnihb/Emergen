import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { newsreader, publicSans } from "@/components/emergen/fonts";
import LandingPage from "@/components/emergen/landing-page";
import "@/components/emergen/emergen.css";

export const metadata: Metadata = {
  title: "Emergen — One tap. Your people know where you are.",
  description:
    "Emergen sends your location to up to five verified close ones by SMS — no app needed on their end. Find the nearest hospital, or talk it through with a calm voice assistant.",
  openGraph: {
    type: "website",
    title: "Emergen — Your people know where you are",
    description: "A personal-safety companion for the moments you don't plan for.",
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f2e8",
};

export default async function Home() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session?.user) redirect("/dashboard");

  return (
    <div className={`${newsreader.variable} ${publicSans.variable} emergen-landing`}>
      <LandingPage />
    </div>
  );
}
