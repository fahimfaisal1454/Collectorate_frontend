import React from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

export default function ErrorPage() {
  return (
    <div className="min-h-screen bg-[#fff9e5] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-8xl font-bold text-[#0A1A43] mb-4">404</h1>
      <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-2">
        পৃষ্ঠা খুঁজে পাওয়া যায়নি
      </h2>
      <p className="text-gray-600 mb-6">
        দুঃখিত, আপনি যে পৃষ্ঠাটি খুঁজছেন সেটি আমাদের সাইটে নেই।
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 bg-[#0A1A43] text-white px-5 py-2 rounded hover:bg-[#12306d] transition"
      >
        <FaArrowLeft /> হোমপেইজে ফিরে যান
      </Link>
    </div>
  );
}
