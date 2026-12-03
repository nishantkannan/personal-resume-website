import type { Metadata } from "next";
import Link from "next/link";
import { FraudEmbed } from "@/components/FraudEmbed";

export const metadata: Metadata = {
  title: "Credit card fraud detection | Nishant Kannan",
  description:
    "A fraud model for 284,807 card payments: chronological validation, a cost-based alert threshold, bootstrap confidence intervals and SHAP explanations, in an executive dashboard.",
};

const REPO = "https://github.com/nishantkannan/Fraud-Detection-Dashboard";

export default function FraudDetectionPage() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-[76rem] items-center justify-between gap-4 px-4 py-4 sm:px-8">
          <Link href="/#project-fraud" className="text-[0.9rem] font-semibold hover:text-contour">
            ← Nishant Kannan
          </Link>
          <a href={REPO} target="_blank" rel="noopener noreferrer" className="text-[0.85rem] text-ink-soft hover:text-ink">
            Code on GitHub
          </a>
        </div>
      </header>
      <main id="main">
        <h1 className="sr-only">Credit card fraud detection</h1>
        <FraudEmbed />
      </main>
    </div>
  );
}
