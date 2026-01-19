import React from "react";

const firstClassTeachers = [
  {
    id: 1,
    name: "মোঃ মোয়াজ্জেম হোসেন",
    designation: "অধ্যক্ষ",
    subject: "",
    phone: "01711823183",
    address: "বাড়ী নং ৬৬/এ, মুজিক সড়ক বাইলেন, ষষ্ঠিতলা পাড়া, যশোর"
  },
  // ... shortened for brevity
];

const secondClassTeachers = [
  {
    id: 44,
    name: "মোঃ জাহাঙ্গীর আলম",
    designation: "প্রদর্শক",
    subject: "",
    phone: "01717665277",
    address: "গ্রামঃ কৃষ্ণনগর, পোঃ-ঝিকরগাছা, থানাঃ ঝিকরগাছা, যশোর"
  },
  // ... shortened for brevity
];

const thirdClassTeachers = [
  {
    id: 49,
    name: "মোঃ মোসলেম আলী",
    designation: "অফিস সহকারী কাম হিঃ সহঃ",
    subject: "",
    phone: "01724082199",
    address: "গ্রামঃ কীর্তিপুর, পোঃ-ঝিকরগাছা, থানাঃ ঝিকরগাছা, সদর, যশোর"
  },
  // ... shortened for brevity
];

export default function TeachersAndStaff() {
  return (
    <div className="p-4 md:p-8 bg-[#fff9e5]-100">
      <h1 className="text-center text-2xl md:text-3xl font-bold text-[#0A3B68] mb-2">
        যশোর কালেক্টরেট স্কুল
      </h1>
      <h2 className="text-center text-lg md:text-xl font-semibold mb-6">
        শিক্ষক ও কর্মচারীবৃন্দ - ২০২৪
      </h2>

      <Section title="১ম শ্রেণীর শিক্ষক/কর্মকর্তা" data={firstClassTeachers} />
      <Section title="২য় শ্রেণীর শিক্ষক/কর্মকর্তা" data={secondClassTeachers} />
      <Section title="৩য় শ্রেণীর কর্মচারী" data={thirdClassTeachers} />
    </div>
  );
}

function Section({ title, data }) {
  return (
    <div className="bg-[#fff9e5] mb-10">
      <h3 className="text-xl font-bold border-b-2 border-[#0A3B68] pb-1 text-center text-[#0A3B68] mb-4">
        {title}
      </h3>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-300">
          <thead className="bg-[#0A3B68] text-white text-sm">
            <tr>
              <th className="border p-2">ক্রমিক</th>
              <th className="border p-2 text-left">নাম</th>
              <th className="border p-2">পদবী</th>
              <th className="border p-2">বিষয়</th>
              <th className="border p-2">ফোন</th>
              <th className="border p-2 text-left">ঠিকানা</th>
            </tr>
          </thead>
          <tbody>
            {data.map((person) => (
              <tr key={person.id} className="text-sm border-t">
                <td className="border p-2 text-center">{person.id}</td>
                <td className="border p-2 text-left">{person.name}</td>
                <td className="border p-2 text-center">{person.designation}</td>
                <td className="border p-2 text-center">{person.subject}</td>
                <td className="border p-2 text-center">{person.phone}</td>
                <td className="border p-2 text-left">{person.address}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
