import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useRef } from "react";

import { Footer } from "@/components/vaultkey/Footer";
import { Header } from "@/components/vaultkey/Header";
import { Hero } from "@/components/vaultkey/Hero";
import { PasswordGenerator } from "@/components/vaultkey/PasswordGenerator";
import { PrivacySection } from "@/components/vaultkey/PrivacySection";
import { SecurityTips } from "@/components/vaultkey/SecurityTips";

const title = "VaultKey — Secure Password Generator";
const description =
  "Generate strong passwords locally in your browser with the Web Crypto API. No account, no uploads, no password history.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const generateRef = useRef<(() => void) | null>(null);

  const registerGenerate = useCallback((fn: () => void) => {
    generateRef.current = fn;
  }, []);

  const handleHeroGenerate = useCallback(() => {
    generateRef.current?.();
    document.getElementById("generator")?.scrollIntoView({ block: "start", behavior: "smooth" });
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero onGenerate={handleHeroGenerate} />
        <PasswordGenerator registerGenerate={registerGenerate} />
        <PrivacySection />
        <SecurityTips />
      </main>
      <Footer />
    </div>
  );
}
