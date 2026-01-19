import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { MdEdit } from "react-icons/md";
import { RiDeleteBin6Fill } from "react-icons/ri";
import AxiosInstance from "../../../components/AxiosInstance";
import { useUser } from "../../../Provider/UseProvider";

export default function AddNotice() {
  const [notices, setNotices] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    pdf_file: null,
    existing_file: null,
  });
  const { user } = useUser();
  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const noticesPerPage = 15;

  /* ================= FETCH ================= */
  const fetchNotices = async () => {
    try {
      const res = await AxiosInstance.get("notices/");
      setNotices(res.data.reverse());
    } catch (err) {
      console.log("নোটিশ লোড ব্যর্থ ❌", err.message);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  /* ================= HANDLERS ================= */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData((p) => ({
      ...p,
      pdf_file: file || null,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title) {
      toast.error("শিরোনাম অবশ্যই প্রয়োজন ❌");
      return;
    }

    const data = new FormData();
    data.append("title", formData.title);

    if (formData.description) {
      data.append("description", formData.description);
    }

    if (formData.pdf_file) {
      data.append("pdf_file", formData.pdf_file);
    }

    try {
      if (editMode) {
        await AxiosInstance.put(`notices/${editId}/`, data);
        toast.success("নোটিশ সফলভাবে আপডেট হয়েছে ✅");
      } else {
        await AxiosInstance.post("notices/", data);
        toast.success("নতুন নোটিশ সফলভাবে যোগ হয়েছে ✅");
      }

      setFormData({
        title: "",
        description: "",
        pdf_file: null,
        existing_file: null,
      });
      document.getElementById("notice_modal").close();
      fetchNotices();
      setEditMode(false);
      setEditId(null);
    } catch (err) {
      toast.error("নোটিশ সংরক্ষণ করতে ব্যর্থ হয়েছে ❌");
    }
  };

  /* ================= EDIT ================= */
  const editNotice = (notice) => {
    setFormData({
      title: notice.title,
      description: notice.description || "",
      pdf_file: null,                // 🔴 IMPORTANT FIX
      existing_file: notice.pdf_file || null,
    });
    setEditMode(true);
    setEditId(notice.id);
    document.getElementById("notice_modal").showModal();
  };

  /* ================= DELETE ================= */
  const deleteNotice = async (id) => {
    if (!window.confirm("আপনি কি এই নোটিশটি মুছে ফেলতে চান?")) return;
    try {
      await AxiosInstance.delete(`notices/${id}/`);
      toast.success("নোটিশ সফলভাবে মুছে ফেলা হয়েছে ✅");
      fetchNotices();
    } catch {
      toast.error("নোটিশ মুছতে ব্যর্থ হয়েছে ❌");
    }
  };

  /* ================= PAGINATION ================= */
  const indexOfLastNotice = currentPage * noticesPerPage;
  const indexOfFirstNotice = indexOfLastNotice - noticesPerPage;
  const currentNotices = notices.slice(
    indexOfFirstNotice,
    indexOfLastNotice
  );
  const totalPages = Math.ceil(notices.length / noticesPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  /* ================= UI ================= */
  return (
    <div className="p-4  max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-lg text-blue-600 md:text-xl font-semibold ">
          📌 সকল নোটিশসমূহ
        </h2>

        <button
          onClick={() => {
            setFormData({
              title: "",
              description: "",
              pdf_file: null,
              existing_file: null,
            });
            setEditMode(false);
            document.getElementById("notice_modal").showModal();
          }}
          className="btn btn-sm md:btn-md text-white bg-blue-600 hover:bg-blue-700 px-2 py-2 rounded-lg"
        >
          <span className="">+</span> নতুন নোটিশ যোগ করুন
        </button>
      </div>

      {/* ================= TABLE ================= */}
      <div className="overflow-x-auto border shadow-md bg-white rounded-lg">
        <table className="table w-full border border-gray-300">
          <thead className="bg-blue-600 text-white text-sm">
            <tr className="text-center">
              <th className="border border-gray-300 py-2">ক্রমিক</th>
              <th className="border border-gray-300 py-2">শিরোনাম</th>
              <th className="border border-gray-300 py-2">তারিখ</th>
              <th className="border border-gray-300 py-2">বিবরণ</th>
              <th className="border border-gray-300 py-2">ফাইল</th>
              <th className="border border-gray-300 py-2">কার্যক্রম</th>
            </tr>
          </thead>

          <tbody>
            {currentNotices.length > 0 ? (
              currentNotices.map((notice, i) => (
                <tr
                  key={notice.id}
                  className="hover:bg-blue-50 transition-all border-t border-gray-200"
                >
                  <td className="border border-gray-300 text-center py-2">
                    {indexOfFirstNotice + i + 1}
                  </td>
                  <td className="border border-gray-300 font-medium px-2 py-2">
                    {notice.title}
                  </td>
                  <td className="border border-gray-300 text-center px-2 py-2">
                    {new Date(notice.date).toLocaleDateString("bn-BD", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </td>
                  <td className="border border-gray-300 px-2 py-2">
                    {notice.description || "প্রযোজ্য নয়"}
                  </td>
                  <td className="border border-gray-300 text-center px-2 py-2">
                    {notice.pdf_file ? (
                      <a
                        href={notice.pdf_file}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-600 hover:underline"
                      >
                        ফাইল দেখুন
                      </a>
                    ) : (
                      "প্রযোজ্য নয়"
                    )}
                  </td>
                  <td className="border border-gray-300 px-2 py-2">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => editNotice(notice)}
                        className="btn btn-xs bg-yellow-500 hover:bg-yellow-600 text-white"
                      >
                        <MdEdit />
                      </button>
                      <button
                        onClick={() => deleteNotice(notice.id)}
                        className="btn btn-xs bg-red-500 hover:bg-red-600 text-white"
                      >
                        <RiDeleteBin6Fill />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="text-center py-4">
                  কোনো নোটিশ পাওয়া যায়নি
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ================= MODAL ================= */}
      <dialog
        id="notice_modal"
        className="modal bg-white p-6 rounded-lg shadow-md space-y-5"
      >
        <div className="modal-box max-w-2xl bg-white">
          <form method="dialog">
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
              ✕
            </button>
          </form>

          <form onSubmit={handleSubmit}>
            <div>
              <label className="block mb-1 text-sm font-semibold text-gray-700">
                শিরোনাম <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="title"
                required
                value={formData.title}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>

            <div>
              <label className="block mb-1 text-sm font-semibold text-gray-700">
                বিবরণ
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md resize-none"
              ></textarea>
            </div>

            <div>
              <label className="block mb-1 text-sm font-semibold text-gray-700">
                পিডিএফ / ছবি
              </label>
              <input
                type="file"
                name="pdf_file"
                accept="application/pdf,image/*"
                onChange={handleFileChange}
                className="w-full border border-gray-300 rounded-md px-3 py-2"
              />

              {editMode && formData.existing_file && (
                <p className="text-sm text-gray-600 mt-2">
                  বর্তমান ফাইল:{" "}
                  <a
                    href={formData.existing_file}
                    target="_blank"
                    rel="noreferrer"
                    className="text-green-600 hover:underline"
                  >
                    {formData.existing_file.split("/").pop()}
                  </a>
                </p>
              )}
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t">
              <button
                type="button"
                onClick={() =>
                  document.getElementById("notice_modal").close()
                }
                className="px-4 py-2 bg-red-500 text-white text-sm rounded-md"
              >
                বাতিল করুন
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-green-600 text-white text-sm rounded-md"
              >
                {editMode ? "আপডেট করুন" : "সংরক্ষণ করুন"}
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  );
}
