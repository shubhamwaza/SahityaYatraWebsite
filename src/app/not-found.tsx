import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4 px-6 py-16 text-center bg-[#F8F4EC]">
      <p className="text-7xl sm:text-8xl font-extrabold text-[#DED0BC] leading-none tabular-nums">
        404
      </p>
      <h1 className="text-2xl sm:text-3xl font-bold text-[#1F1A16]">
        Page Not Found
      </h1>
      <p className="text-sm sm:text-base text-[#54483E] max-w-md">
        The page you are looking for does not exist or may have moved.
      </p>
      <Link
        href="/"
        className="mt-3 inline-flex items-center px-6 py-2.5 bg-[#E8850A] hover:bg-[#C06B00] text-white rounded-full font-semibold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8850A]"
      >
        Go to Home
      </Link>
    </div>
  );
}
