import Link from "next/link";
import { AlertTriangle, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#f6f5f3] flex items-center justify-center px-6">
      <div className="max-w-xl w-full text-center bg-white border border-gray-200 rounded-3xl p-10 shadow-xl">
        
        {/* Icon */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-600/10 text-red-600">
          <AlertTriangle size={32} />
        </div>

        {/* Heading */}
        <h1 className="mt-6 text-5xl font-extrabold text-gray-900">
          404
        </h1>

        <h2 className="mt-3 text-2xl font-bold text-gray-900">
          Page not found
        </h2>

        {/* Description */}
        <p className="mt-4 text-gray-600 leading-relaxed">
          The page you’re looking for doesn’t exist.
        </p>

        {/* Actions */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-[#9e0025] transition"
          >
            Go to Home
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="/short-courses"
            className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-900 hover:bg-gray-50 transition"
          >
            View Programmes
          </Link>
        </div>
      </div>
    </main>
  );
}
