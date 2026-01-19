import React, { useEffect, useState } from 'react';
import AxiosInstance from "../../components/AxiosInstance"
import defaultImage from '../../assets/images/person.PNG';
import AOS from 'aos';
import 'aos/dist/aos.css';



export default function PrinciplesSaying() {
  const [principal, setPrincipal] = useState(null);

   useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 150,
      easing: "ease-in-out",
    });

    AxiosInstance.get("principal-vice-principal/")
      .then((res) => {
        const data = res.data;
        const principalData = data.find(
          (person) => person.designation === "principal"
        );
        setPrincipal(principalData);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load principal data:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="bg-[#fff9e5]">
      {/* 🔹 Top Heading Bar */}
      <div className="bg-[#0A1A43] text-white text-center py-6">
        <h1 className="text-2xl font-bold">অধ্যক্ষের বার্তা</h1>
      </div>

        <div
          className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 py-12 px-6 items-center bg-white shadow-lg rounded-lg mt-6"
        >
          {/* 📸 Left Side: Principal's Photo */}
          <div className="flex flex-col items-center justify-center">
            <img
              src={principal ? principal.photo : defaultImage} 
              alt="অধ্যক্ষের ছবি"
              className="w-48 h-48 rounded-full object-cover border-4 border-[#0A1A43] mb-3"
            />
             <p className="text-sm text-gray-700">
                {principal && principal.designation === "principal"
                  ? "অধ্যক্ষ"
                  : principal && principal.designation === "vice_principal"
                  ? "প্রধান অধ্যক্ষ"
                  : "অধ্যক্ষ"}
              </p>
          </div>

          {/* 📝 Right Side: Message */}
          <div className="text-gray-800 text-sm md:text-base leading-relaxed">
            <p className="mb-4">
              {principal && principal.message || "যশোর কালেক্টরেট স্কুলে আপনাকে স্বাগতম..."}
            </p>
            <div className="mt-6 text-right">
              <p className="font-semibold text-[#0A1A43]">
                {principal && principal.full_name || "মোঃ মোদাচ্ছর হোসেন"}
              </p>
              <p className="text-sm text-gray-600">
                {principal && principal.designation === "principal"
                  ? "অধ্যক্ষ"
                  : principal && principal.designation === "vice_principal"
                  ? "প্রধান অধ্যক্ষ"
                  : "অধ্যক্ষ"}
              </p>
              <p className="text-sm text-gray-600">
                {principal && principal.contact_email || ""}
              </p>
              <p className="text-sm text-gray-600">
                {principal && principal.contact_phone || ""}
              </p>
              <p className="text-sm text-gray-600">
                যশোর কালেক্টরেট স্কুল, যশোর
              </p>
            </div>
          </div>
        </div>
    </div>
  );
}
