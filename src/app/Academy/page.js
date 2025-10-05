"use client";
import Link from "next/link";

export default function AcademyPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 flex flex-col items-center p-10">
      <h1 className="text-5xl font-extrabold text-gray-800 mb-6">Phemphetse Academy</h1>
      <img
        src="https://www.phemphetsegroup.co.za/images/TrainingSlider1-Mechanical.jpg"
        alt="Academy"
        className="w-full max-w-4xl rounded-2xl shadow-lg mb-6"
      />
      <p className="text-lg text-gray-600 max-w-3xl text-center mb-8">
        Our academy trains students in electrical, electronics, PLC, and welding trades.
        Learn from experienced professionals and gain real-world skills.
      </p>
      <Link
        href="/"
        className="px-6 py-3 rounded-full bg-green-600 text-white font-semibold shadow hover:bg-green-700 transition"
      >
        ⬅ Back to Main Website
      </Link>
    </main>
  );
}
