import type { Metadata } from "next";
import Link from "next/link";
import ContactSection from "../components/contact-section";

export const metadata: Metadata = {
  title: "Contact Us | Dicaso Lab",
};

export default function ContactPage() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center py-12">
      <div className="w-full px-6">
        <div className="mx-auto w-full max-w-3xl">
          <Link
            href="/"
            className="rounded text-sm text-gray-600 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            ← Back to home
          </Link>
          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-3 text-gray-600">
            Have a project in mind? Send us a message and we&apos;ll get back
            to you.
          </p>
        </div>
      </div>
      <ContactSection />
      <section aria-labelledby="office-heading" className="w-full px-6 pb-4">
        <div className="mx-auto w-full max-w-3xl">
          <h2 id="office-heading" className="text-2xl font-bold tracking-tight">
            Our office
          </h2>
          <address className="mt-3 not-italic text-gray-600">
            107, G Block, DHA Phase 1, Lahore, Pakistan
          </address>
        </div>
      </section>
    </main>
  );
}
