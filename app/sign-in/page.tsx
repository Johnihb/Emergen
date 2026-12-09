import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { GITHUB_URL, PROJECT_DISCLAIMER } from "@/lib/site";
import { newsreader, publicSans } from "@/components/emergen/fonts";
import SignalMark from "@/components/emergen/signal-mark";
import SignInPanel from "@/components/emergen/sign-in-panel";
import "@/components/emergen/emergen.css";

export const metadata: Metadata = {
  title: "Sign in — Emergen",
  description: "Sign in to Emergen to set up your safety circle and keep your close ones one tap away.",
  openGraph: {
    type: "website",
    title: "Sign in — Emergen",
    description: "Sign in to Emergen to set up your safety circle and keep your close ones one tap away.",
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f2e8",
};

export default async function SignInPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session?.user) redirect("/dashboard");

  const year = new Date().getFullYear();

  return (
    <div className={`${newsreader.variable} ${publicSans.variable} emergen-landing`}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <div className="wrap header-inner">
          <Link className="brand" href="/" aria-label="Emergen home">
            <SignalMark className="brand-mark" />
            <span>Emergen</span>
          </Link>
          <Link className="text-link" href="/">
            Back to home
          </Link>
        </div>
      </header>

      <main className="signin-main" id="main">
        <div className="wrap signin-wrap">
          <SignInPanel />
        </div>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-bottom">
            <p className="footer-disclaimer">
              Emergen complements emergency services. It does not replace them. If you are in immediate
              danger, call your local emergency number. {PROJECT_DISCLAIMER}{" "}
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                View the source on GitHub
              </a>
              .
            </p>
            <p className="copyright">© {year} Emergen</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
