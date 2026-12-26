import Link from "next/link";
import type { Metadata } from "next";
import { EmailCapture } from "@/components/ui/EmailCapture";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Read Chapter 1 Free - The Blinding",
  description:
    "Read the first chapter of The Blinding free. A blind admiral, a cursed ship, and the journey that begins when war ends.",
  openGraph: {
    title: "Read Chapter 1 Free - The Blinding",
    description:
      "The war is over. The celebrations are done. And Admiral Ulysses Theron is about to make the choice that costs him everything.",
    type: "article",
    url: "https://theulyssesuniverse.com/free-chapter",
    images: [
      {
        url: "https://theulyssesuniverse.com/images/blog/the-bridge.webp",
        width: 1672,
        height: 941,
        alt: "The bridge of the Odyssey - a cinematic still",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Read Chapter 1 Free - The Blinding",
    description: "First chapter of the Ulysses Universe trilogy. Free to read.",
    images: ["https://theulyssesuniverse.com/images/blog/the-bridge.webp"],
  },
};

export default function FreeChapterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center py-20">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: SITE_URL },
          { name: "Free Chapter", url: `${SITE_URL}/free-chapter` },
        ])}
      />
      <div className="mx-auto max-w-xl px-6 text-center">
        {/* Minimal branding */}
        <Link href="/" className="inline-block mb-12">
          <span className="font-display text-lg text-gold tracking-wider">
            The Ulysses Universe
          </span>
        </Link>

        {/* Headline */}
        <h1 className="font-display text-3xl md:text-4xl text-text-primary tracking-wide mb-6">
          Read Chapter 1 of The Blinding - Free
        </h1>

        <p className="font-body text-text-secondary leading-relaxed mb-4">
          The war is over. The celebrations are done. And Admiral Ulysses Theron
          is about to make the choice that costs him everything.
        </p>

        <p className="font-body text-text-secondary leading-relaxed mb-8">
          Chapter 1 opens on the bridge of the Odyssey at Troy Station. Enter
          your email and it&apos;s yours - delivered straight to your inbox. No
          strings, no login, no catch.
        </p>

        {/* Form */}
        <div className="bg-void-dark border border-border rounded-lg p-8 mb-8">
          <EmailCapture />
        </div>

        {/* Trust signals */}
        <div className="space-y-2">
          <p className="font-ui text-xs text-text-tertiary">
            Free. No spam. Unsubscribe any time.
          </p>
          <p className="font-body text-xs text-text-tertiary">
            Delivered as a PDF via email. Your data is handled per our{" "}
            <a href="/privacy" className="text-gold/60 hover:text-gold transition-colors">
              privacy policy
            </a>
            .
          </p>
        </div>

        {/* Back link */}
        <div className="mt-12">
          <Link
            href="/"
            className="font-ui text-sm text-text-tertiary hover:text-gold transition-colors"
          >
            &larr; Back to theulyssesuniverse.com
          </Link>
        </div>
      </div>
    </div>
  );
}
