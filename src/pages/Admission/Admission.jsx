import React from "react";
import useInstitutionInfo from "../../utils/useInstituteInfo";

export default function Admission() {
  const { info } = useInstitutionInfo(); // Assuming useInstitutionInfo is imported
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-[#0A1A43] mb-6 text-center border-b pb-2">
        ভর্তি তথ্য
      </h1>

      {/* Admission Overview */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold text-[#0A3B68] mb-2">ভর্তির সাধারণ নির্দেশনা</h2>
        {info.map((item) => (
        <p key={item.id} className="text-gray-700 leading-relaxed">                             
          {item.name} ভর্তি সম্পূর্ণ স্বচ্ছ ও নীতিমালাভিত্তিক প্রক্রিয়ার মাধ্যমে সম্পন্ন হয়।
          ভর্তি কার্যক্রম প্রতি বছর নির্ধারিত সময়ে শুরু হয় এবং বিদ্যালয়ের নোটিশ বোর্ড এবং ওয়েবসাইটে বিস্তারিত জানানো হয়।
        </p>
        ))}
       
      </section>

      {/* Eligibility */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold text-[#0A3B68] mb-2">ভর্তির যোগ্যতা</h2>
        <ul className="list-disc list-inside text-gray-700">
          <li>প্রথম শ্রেণির জন্য: ন্যূনতম বয়স ৬ বছর</li>
          <li>উচ্চ শ্রেণির জন্য: পূর্ববর্তী শ্রেণির পাসের সনদ</li>
          <li>ভর্তির পরীক্ষা ও সাক্ষাৎকারে উত্তীর্ণ হওয়া আবশ্যক</li>
        </ul>
      </section>

      {/* Required Documents */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold text-[#0A3B68] mb-2">প্রয়োজনীয় কাগজপত্র</h2>
        <ul className="list-disc list-inside text-gray-700">
          <li>জন্ম সনদের সত্যায়িত কপি</li>
          <li>পূর্ববর্তী বিদ্যালয়ের সনদ / টিসি</li>
          <li>দুই কপি পাসপোর্ট সাইজের ছবি</li>
          <li>অভিভাবকের জাতীয় পরিচয়পত্রের কপি</li>
        </ul>
      </section>

      {/* Admission Process */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold text-[#0A3B68] mb-2">ভর্তির ধাপসমূহ</h2>
        <ol className="list-decimal list-inside text-gray-700">
          <li>অনলাইনে/বিদ্যালয় থেকে আবেদন ফর্ম সংগ্রহ</li>
          <li>ফর্ম পূরণ করে নির্ধারিত সময়ে জমা প্রদান</li>
          <li>ভর্তির পরীক্ষা (যদি প্রযোজ্য হয়)</li>
          <li>ফলাফল প্রকাশ ও নির্বাচিত শিক্ষার্থীদের তালিকা</li>
          <li>নির্ধারিত সময়ে ভর্তি ফি প্রদান ও ভর্তি নিশ্চিতকরণ</li>
        </ol>
      </section>

      {/* Contact */}
      <section>
        <h2 className="text-xl font-semibold text-[#0A3B68] mb-2">যোগাযোগ</h2>
        <p className="text-gray-700 leading-relaxed">
          ভর্তি সংক্রান্ত যেকোনো তথ্যের জন্য নিচের ঠিকানায় যোগাযোগ করুন:
        </p>
        <p className="mt-2">
          📞 <strong>ফোন:</strong> ০৪২১-xxxxxxx <br />
          📧 <strong>ইমেইল:</strong>{" "}
          <a
            href="mailto:info@collectorateschool.gov.bd"
            className="text-blue-600 underline"
          >
            info@collectorateschool.gov.bd
          </a>
        </p>
      </section>
    </div>
  );
}
