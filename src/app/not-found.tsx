import Link from "next/link";
import { FileQuestion, ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0B1F3A]/8 text-[#0B1F3A]">
        <FileQuestion className="h-8 w-8" aria-hidden="true" />
      </div>
      <h1 className="mt-6 text-2xl font-extrabold text-[#0B1F3A] sm:text-3xl">
        Page or Document Guide Not Found
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        The requested document guide or service page is unavailable in this prototype. Browse our full 18-document directory instead.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link
          href="/documents"
          className="inline-flex items-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#133158]"
        >
          <Search className="h-4 w-4 text-[#FF9933]" aria-hidden="true" />
          Browse Document Directory
        </Link>
      </div>
    </div>
  );
}
