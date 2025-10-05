"use client";
import Link from "next/link";

export default function ElectricalPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex flex-col items-center p-10">
      <h1 className="text-5xl font-extrabold text-gray-800 mb-6">
        Phemphetse Trading & Projects
      </h1>
      <img
        src="https://www.phemphetsegroup.co.za/images/20240109_114700.jpg"
        alt="Working"
        className="w-full max-w-4xl rounded-2xl shadow-lg mb-6"
      />
      <p className="text-lg text-gray-600 max-w-3xl text-center mb-8">
        We provide professional services in fixing electrical systems,
        maintaining sub-stations, and installing lightning arresters.
        Our skilled engineers ensure safe and reliable solutions.
      </p>
      <Link
        href="/"
        className="px-6 py-3 rounded-full bg-blue-600 text-white font-semibold shadow hover:bg-blue-700 transition"
      >
        ⬅ Back to Main Website
      </Link>
    </main>
  );
}
