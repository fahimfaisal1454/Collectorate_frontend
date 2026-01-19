import React, { useState } from 'react';
import useInstitutionInfo from "../../utils/useInstituteInfo";
import AxiosInstance from "../../components/AxiosInstance"; 

export default function Contact() {
  const { info } = useInstitutionInfo();
  const institute = info?.[0] || {};
  const [status, setStatus] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email.trim() && !formData.phone.trim()) {
      setStatus('❌ অনুগ্রহ করে ইমেইল অথবা ফোন নম্বর প্রদান করুন।');
      return;
    }

    setStatus('পাঠানো হচ্ছে...');

    try {
      // ✅ Post to your backend API only
      await AxiosInstance.post("contacts/", formData);

      setStatus('✅ মেসেজ সফলভাবে পাঠানো হয়েছে!');
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: '',
      });
    } catch (error) {
      console.error("❌ Error occurred:", error);
      setStatus('❌ দুঃখিত, মেসেজ পাঠানো যায়নি। পরে চেষ্টা করুন।');
    }
  };

  return (
    <div id="contact" className="bg-[#a0aac0]">
      {/* Banner */}
      <div className="bg-[#0055A5] text-white text-center py-4 px-3">
        <h1 className="text-xl sm:text-2xl font-bold">যোগাযোগ করুন</h1>
        <p className="text-sm sm:text-base">
          {institute?.name || "যশোর কালেক্টরেট স্কুল"}, 
          {institute?.address || "কালেক্টরেট চত্বর, যশোর"}
        </p>
      </div>

      {/* Main Section */}
      <div className="max-w-6xl mx-auto py-6 px-4 grid gap-4 md:grid-cols-3">
        
        {/* 1️⃣ College Info */}
        <div className="p-8 text-[#0A1A43] bg-white rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-4">যোগাযোগের তথ্য</h2>
          <div className="space-y-4 text-sm">
            <div>
              <h3 className="font-semibold">📍 ঠিকানা</h3>
              <p>
                {institute?.name || "যশোর কালেক্টরেট স্কুল"}<br />
                {institute?.address || "কালেক্টরেট চত্বর, যশোর"}
              </p>
            </div>
            <div>
              <h3 className="font-semibold">📞 ফোন</h3>
              <p>{institute?.phone || "+৮৮০২৪৭৭৭৬২৯৭৫"}</p>
            </div>
            <div>
              <h3 className="font-semibold">📧 ইমেইল</h3>
              <p>{institute?.email || "principaljcs19@yahoo.com"}</p>
            </div>
            <div>
              <h3 className="font-semibold">🕘 অফিস সময়</h3>
              <p>রবি - বৃহঃ: সকাল ৮টা - বিকেল ২টা</p>
            </div>
          </div>
        </div>
       
        {/* 2️⃣ Contact Form */}
        <div className="bg-white rounded-lg shadow p-4 flex flex-col">
          <h2 className="text-lg font-bold text-[#0055A5] border-b pb-2 mb-2">
            যোগাযোগ ফর্ম
          </h2>
          <form onSubmit={handleSubmit} className="flex flex-col space-y-3">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="আপনার নাম"
              required
              className="border border-gray-300 rounded px-2 py-1 text-sm focus:ring-2 focus:ring-[#0055A5] outline-none"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="আপনার ইমেইল (optional)"
              className="border border-gray-300 rounded px-2 py-1 text-sm focus:ring-2 focus:ring-[#0055A5] outline-none"
            />
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="আপনার ফোন নম্বর (optional)"
              className="border border-gray-300 rounded px-2 py-1 text-sm focus:ring-2 focus:ring-[#0055A5] outline-none"
            />
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="আপনার বার্তা"
              rows={3}
              required
              className="border border-gray-300 rounded px-2 py-1 text-sm focus:ring-2 focus:ring-[#0055A5] outline-none"
            />
            <button
              type="submit"
              className="bg-[#0055A5] text-white rounded px-3 py-1.5 text-sm hover:bg-[#083052] transition"
            >
              পাঠান
            </button>
          </form>
          {status && <p className="mt-2 text-sm text-green-700">{status}</p>}
        </div>

        {/* 3️⃣ Person Contact */}
        <div className="bg-white rounded-lg shadow p-5 flex flex-col items-center text-center">
          <h2 className="text-xl font-bold text-[#0A1A43] mb-4">অফিস স্টাফ</h2>
          <div className="space-y-5 text-sm text-black">
            <div className='space-y-2'>
              <p className="font-semibold text-black">অফিস সহকারী কম্পিউটার অপারেটর</p>
              <p>নাম: মাহফুজাতুন্নেছা</p>
              <p>ফোন: ০১৯১৮-৫৯৫৮৪৫</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
