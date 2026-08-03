import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#030712] text-white">

      <h1 className="text-8xl font-black">
        404
      </h1>

      <p className="mt-5 text-gray-400">
        Oops! Page not found.
      </p>

      <Link
        href="/"
        className="mt-10 rounded-xl bg-blue-600 px-6 py-3"
      >
        Go Home
      </Link>

    </div>
  );
}