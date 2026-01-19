import React, { useState } from "react";
import AxiosInstance from "../../../components/AxiosInstance";

const AddClass = () => {
  const [className, setClassName] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await AxiosInstance.post("classes/", { name: className });
      alert("Class added successfully");
      setClassName("");
    } catch (error) {
      console.error(error);
      alert("Failed to add class");
    }
  };

  return (
    <div className="max-w-md mx-auto p-4">
      <h2 className="text-xl font-semibold mb-4">শ্রেণি যোগ করুন</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="শ্রেণির নাম"
          className="w-full border rounded p-2"
          value={className}
          onChange={(e) => setClassName(e.target.value)}
          required
        />
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded"
        >
          সংরক্ষণ করুন
        </button>
      </form>
    </div>
  );
};

export default AddClass;