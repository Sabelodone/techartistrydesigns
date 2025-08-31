"use client";

import { Button } from "../../components/ui/button";
import Link from "next/link";

export default function ThankYouPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 text-white p-6">
      <h1 className="text-3xl font-bold mb-4">Thank You!</h1>
      <p className="mb-6 text-center text-slate-300">
        <p>We&apos;ve received your quote request and will get back to you within 24 hours.</p>

      </p>
      <Link href="/">
        <Button className="bg-gradient-to-r from-yellow-500 to-purple-600 text-white hover:from-yellow-600 hover:to-purple-700">
          Back to Home
        </Button>
      </Link>
    </div>
  );
}
