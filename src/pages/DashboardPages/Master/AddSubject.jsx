import React, { useEffect, useState } from "react";
import AxiosInstance from "../../../components/AxiosInstance";

const AddSubject = () => {
  const [subjectName, setSubjectName] = useState("");
  const [classId, setClassId] = useState("");
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    AxiosInstance.get("classes/")
      .then((res) => setClasses(res.data))
      .catch((err) => console.error("Error fetching classes:", err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await AxiosInstance.post("subjects/", {
        name: subjectName,
        class_name: classId,
      });
      alert("Subject added successfully");
      setSubjectName("");
      setClassId("");
    } catch (error) {
      console.error(error);
      alert("Failed to add subject");
    }
  };

  return (
    <div className="max-w-md mx-auto p-4">
      <h2 className="text-xl font-semibold mb-4">বিষয় যোগ করুন</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <select
          value={classId}
          onChange={(e) => setClassId(e.target.value)}
          className="w-full border rounded p-2"
          required
        >
          <option value="">-- শ্রেণি নির্বাচন করুন --</option>
          {classes.map((cls) => (
            <option key={cls.id} value={cls.id}>
              {cls.name}
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="বিষয়ের নাম"
          className="w-full border rounded p-2"
          value={subjectName}
          onChange={(e) => setSubjectName(e.target.value)}
          required
        />

        <button
          type="submit"
          className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded"
        >
          সংরক্ষণ করুন
        </button>
      </form>
    </div>
  );
};

export default AddSubject;