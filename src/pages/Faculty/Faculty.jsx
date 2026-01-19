import { useEffect, useMemo, useState } from "react";
import AxiosInstance from "../../components/AxiosInstance";

// API endpoints
const TEACHER_ENDPOINT = "teachers/";
const STAFF_ENDPOINT = "staff/"; // ✅ from your StaffInfo page

export default function Faculty() {
  const [teachers, setTeachers] = useState([]);
  const [staff, setStaff] = useState([]);
  const [loadingTeachers, setLoadingTeachers] = useState(false);
  const [loadingStaff, setLoadingStaff] = useState(false);
  const [errorTeachers, setErrorTeachers] = useState("");
  const [errorStaff, setErrorStaff] = useState("");

  const [activeTab, setActiveTab] = useState("teachers"); // 'teachers' | 'staff'
  const [search, setSearch] = useState("");
  const [designation, setDesignation] = useState("");

  // Pagination (simple client-side)
  const [page, setPage] = useState(1);
  const pageSize = 8;

  // Fetch teachers
  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        setLoadingTeachers(true);
        const res = await AxiosInstance.get(TEACHER_ENDPOINT);
        setTeachers(res.data || []);
      } catch (e) {
        console.error(e);
        setErrorTeachers("শিক্ষকদের তথ্য লোড করতে সমস্যা হয়েছে।");
      } finally {
        setLoadingTeachers(false);
      }
    };
    fetchTeachers();
  }, []);

  // Fetch staff
  useEffect(() => {
    const fetchStaff = async () => {
      try {
        setLoadingStaff(true);
        const res = await AxiosInstance.get(STAFF_ENDPOINT);
        setStaff(res.data || []);
      } catch (e) {
        console.error(e);
        setErrorStaff("স্টাফদের তথ্য লোড করতে সমস্যা হয়েছে।");
      } finally {
        setLoadingStaff(false);
      }
    };
    fetchStaff();
  }, []);

  // Reset page when filters/tab change
  useEffect(() => {
    setPage(1);
  }, [activeTab, search, designation]);

  const list = activeTab === "teachers" ? teachers : staff;
  const loading = activeTab === "teachers" ? loadingTeachers : loadingStaff;
  const error = activeTab === "teachers" ? errorTeachers : errorStaff;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let rows = list || [];
    if (q) {
      rows = rows.filter((p) => {
        const name = (p.full_name || p.name || "").toLowerCase();
        const desig = (p.designation || "").toLowerCase();
        const subj = (p.subject || "").toLowerCase();
        const dept = (p.department || "").toLowerCase();
        return (
          name.includes(q) ||
          desig.includes(q) ||
          subj.includes(q) ||
          dept.includes(q)
        );
      });
    }
    if (designation) {
      rows = rows.filter((p) => (p.designation || "") === designation);
    }
    return rows;
  }, [list, search, designation]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const designations = useMemo(() => {
    // Unique designations for current tab
    return Array.from(
      new Set((list || []).map((p) => p.designation).filter(Boolean))
    );
  }, [list]);

  const subjectLabel = activeTab === "teachers" ? "বিষয়" : "দায়িত্ব";

  return (
    <div className="bg-gray-100 px-3 py-8">
      <h2 className="text-center text-xl mb-1">শিক্ষক ও কর্মচারী তালিকা</h2>
      <p className="text-center text-sm text-gray-600 mb-4">
        নিচের ট্যাব থেকে তালিকা দেখুন
      </p>

      {/* Tabs */}
      <div className="mx-auto mb-5 flex w-full max-w-3xl items-center justify-center gap-2">
        <button
          onClick={() => setActiveTab("teachers")}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            activeTab === "teachers"
              ? "bg-blue-600 text-white shadow"
              : "bg-white text-gray-700 border"
          }`}
        >
          শিক্ষকবৃন্দ ({teachers.length})
        </button>
        <button
          onClick={() => setActiveTab("staff")}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            activeTab === "staff"
              ? "bg-blue-600 text-white shadow"
              : "bg-white text-gray-700 border"
          }`}
        >
          কর্মচারীবৃন্দ ({staff.length})
        </button>
      </div>

      {/* Filters */}
      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-2 mb-4">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={`নাম/পদবি দিয়ে খুঁজুন…`}
          className="h-10 rounded-md border border-gray-300 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-blue-500"
        />
        <select
          value={designation}
          onChange={(e) => setDesignation(e.target.value)}
          className="h-10 rounded-md border border-gray-300 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">সকল পদবি</option>
          {designations.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>

      {/* Error */}
      {error && (
        <p className="text-center text-red-600 text-sm mb-4">{error}</p>
      )}

      {/* Loading skeletons */}
      {loading ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4 my-5 px-1">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="w-full max-w-[340px] space-y-3 rounded-xl bg-white p-4 shadow-lg animate-pulse"
            >
              <div className="h-48 lg:h-[260px] w-full rounded-lg bg-gray-200" />
              <div className="space-y-2">
                <div className="h-4 w-2/3 bg-gray-200 rounded" />
                <div className="h-3 w-1/3 bg-gray-200 rounded" />
                <div className="h-3 w-3/4 bg-gray-200 rounded" />
                <div className="h-3 w-1/2 bg-gray-200 rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <p className="text-center text-gray-500 mt-6">কোনো তথ্য পাওয়া যায়নি</p>
      ) : (
        <>
          {/* Grid */}
          <div className="overflow-x-auto">
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4 my-5 px-1">
              {paginated.map((p, idx) => (
                <Card
                  key={p.id || `${activeTab}-${idx}`}
                  person={p}
                  subjectLabel={subjectLabel}
                />
              ))}
            </div>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center mt-4 gap-2">
              <button
                onClick={() => setPage((s) => Math.max(1, s - 1))}
                disabled={page === 1}
                className="px-3 py-1 rounded border border-gray-300 disabled:opacity-50"
              >
                পূর্ববর্তী
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  onClick={() => setPage(n)}
                  className={`px-3 py-1 rounded ${
                    page === n
                      ? "bg-blue-600 text-white"
                      : "border border-gray-300"
                  }`}
                >
                  {n}
                </button>
              ))}
              <button
                onClick={() => setPage((s) => Math.min(totalPages, s + 1))}
                disabled={page === totalPages}
                className="px-3 py-1 rounded border border-gray-300 disabled:opacity-50"
              >
                পরবর্তী
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function Card({ person, subjectLabel }) {
  const name = person.full_name || person.name || "—";
  const desig = person.designation || "—";
  const subjOrDept =
    person.subject || person.department || person.profile || "—";
  const email = person.contact_email || "—";
  const phone = person.contact_phone || "—";
  const photo = person.photo;

  const fallback = `https://ui-avatars.com/api/?name=${encodeURIComponent(
    name
  )}&background=random`;

  return (
    <div className="w-full max-w-[340px] space-y-3 rounded-xl bg-white p-4 shadow-lg">
      <div className="relative flex h-48 w-full justify-center lg:h-[260px] overflow-hidden rounded-lg">
        <img
          width={340}
          height={400}
          className="bg-black/40 object-cover w-full h-full transform transition-transform duration-300 hover:scale-105"
          src={photo || fallback}
          alt={name}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = fallback;
          }}
        />
      </div>
      <div className="space-y-1">
        <div>
          <h6 className="text-sm font-semibold md:text-base lg:text-lg">
            {name}
          </h6>
          <p className="text-sm text-blue-500">{desig}</p>
        </div>
        <div className="text-left space-y-[1px] text-sm text-gray-600">
          {/* <p className="font-semibold">
            <strong>{subjectLabel}:</strong> {subjOrDept}
          </p> */}
          <p>
            <strong>ফোন:</strong> {phone}
          </p>
          <p>
            <strong>ইমেইল:</strong> {email}
          </p>
        </div>
      </div>
    </div>
  );
}
