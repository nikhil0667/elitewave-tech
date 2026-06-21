import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#030712] text-gray-800 dark:text-gray-100 flex flex-col items-center justify-center p-6 text-center">
      <div className="space-y-6 max-w-md">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center text-white font-extrabold text-2xl mx-auto shadow-md">
          EW
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight font-display">404 - Page Not Found</h1>
        <p className="text-sm text-gray-500 dark:text-slate-400">
          The requested system terminal address does not exist or has been shifted in agile iterations.
        </p>
        <div className="pt-4">
          <Link
            href="/"
            className="px-6 py-3 bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white text-xs font-bold rounded-xl shadow-md hover:shadow-lg transition cursor-pointer inline-block"
          >
            Return to HQ Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
