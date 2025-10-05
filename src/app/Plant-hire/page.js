"use client";
import Link from "next/link";

export default function PlantHirePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-yellow-100 flex flex-col items-center p-10">
      <h1 className="text-5xl font-extrabold text-gray-800 mb-6">Mlotshwa Plant Hire</h1>
      <img
        src="https://mrplanthire.co.za/wp-content/uploads/2022/11/cape-town-plant-hire.jpg"
        alt="Plant Hire"
        className="w-full max-w-4xl rounded-2xl shadow-lg mb-6"
      />
      <p className="text-lg text-gray-600 max-w-3xl text-center mb-8">
        We hire out equipment for plant operations, ensuring your projects run 
        smoothly with reliable and modern machinery.
      </p>
      <Link
        href="/"
        className="px-6 py-3 rounded-full bg-yellow-600 text-white font-semibold shadow hover:bg-yellow-700 transition"
      >
        ⬅ Back to Main Website
      </Link>
    </main>
  );
}
