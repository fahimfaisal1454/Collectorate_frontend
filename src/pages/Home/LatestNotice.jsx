import React from "react";
import { useEffect, useState } from "react";
import AxiosInstance from "../../components/AxiosInstance";
import toast from "react-hot-toast";

export default function LatestNotice() {
  const [notices, setNotices] = useState([]);

  const fetchNotices = async () => {
    try {
      const res = await AxiosInstance.get("notices/");
      setNotices(res.data); // Assuming res.data is an array of notices
    } catch (err) {
      console.error("Failed to fetch notices:", err);
      toast.error("নোটিশ লোড করতে ব্যর্থ ❌");
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);
  return (
    <div className="bg-[#0A1A43] text-white flex overflow-hidden">
      {/* Left label */}
      <div className="bg-[#003366] px-4 py-2 text-sm font-semibold flex items-center whitespace-nowrap">
        সর্বশেষ নোটিশ
      </div>

      {/* Marquee */}
      <div className="relative overflow-hidden flex-1">
        <div className="absolute animate-marquee flex gap-10 px-4 py-2 whitespace-nowrap">
          {notices.map((notice, index) => (
            <span key={index}>▣ {notice.title}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
