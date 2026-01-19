import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { IoIosLogOut } from "react-icons/io";
import { AiFillHome } from "react-icons/ai";
import { MdSettings, MdExpandMore, MdExpandLess } from "react-icons/md";
import { PiBuildingsDuotone } from "react-icons/pi";
import { FiPhone } from "react-icons/fi";
import {
  FaImages,
  FaUserTie,
  FaUserGraduate,
  FaUniversity,
  FaRegCalendarAlt,
} from "react-icons/fa";
import { FaChalkboardTeacher } from "react-icons/fa";
import { RiTeamFill } from "react-icons/ri";
import { BsClipboardData } from "react-icons/bs";

import { useUser } from "../../Provider/UseProvider";
import AxiosInstance from "../AxiosInstance";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [siteMenuOpen, setSiteMenuOpen] = useState(false);
  const [defaultMenuOpen, setDefaultMenuOpen] = useState(false);
  const [academicMenuOpen, setAcademicMenuOpen] = useState(false);
  const [institution, setInstitution] = useState(null);

  const toggleSidebar = () => setCollapsed(!collapsed);
  const { signOut } = useUser();

  useEffect(() => {
    const fetchInstitutionData = async () => {
      try {
        const response = await AxiosInstance.get("/institutions/");
        if (response.data && response.data.length > 0) {
          setInstitution(response.data[0]);
        } else {
          setInstitution(null);
        }
      } catch (error) {
        console.error("Error fetching institution data for sidebar:", error);
        setInstitution(null);
      }
    };
    fetchInstitutionData();
  }, []);

  const handleLogout = () => {
    signOut();
    window.location.href = "/";
  };

  const navLinkStyle = ({ isActive }) =>
    `flex items-center gap-3 px-3 py-2.5 mx-1 rounded-lg transition-all duration-300 ease-in-out group relative overflow-hidden
    ${
      isActive
        ? "bg-white text-blue-900 shadow-lg font-semibold transform scale-105"
        : "text-white hover:bg-white/20 hover:text-white hover:transform hover:scale-105 hover:shadow-md"
    } 
    ${collapsed ? "justify-center text-base px-2" : ""}
    before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/10 before:to-transparent 
    before:translate-x-[-100%] hover:before:translate-x-[100%] before:transition-transform before:duration-700`;

  const menuButtonStyle = (isOpen) =>
    `flex gap-3 w-full px-3 py-2.5 mx-1 text-white rounded-lg transition-all duration-300 ease-in-out
    hover:bg-white/20 hover:transform hover:scale-105 hover:shadow-md relative overflow-hidden
    ${isOpen ? "bg-white/10 shadow-sm" : ""}
    before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/10 before:to-transparent 
    before:translate-x-[-100%] hover:before:translate-x-[100%] before:transition-transform before:duration-700`;

  return (
    <aside
      className={`min-h-screen bg-gradient-to-b from-blue-900 to-blue-950
 text-white flex flex-col shadow-2xl ${
   collapsed ? "w-16" : "w-64"
 } transition-all duration-300 ease-in-out`}
    >
      {/* 🟫 Top Section */}
      <div className="relative">
        <div className="flex items-center px-4 py-4 border-b border-white/10">
          <Link
            to="/"
            className="flex items-center gap-2 transition-transform duration-300 hover:scale-105"
          >
            <img
              src={institution?.logo}
              alt={institution?.name || "logo"}
              className={`object-cover rounded-full transition-all duration-300 border-2 border-white/20 hover:border-white/40 ${
                collapsed ? "w-10 h-10" : "w-12 h-12"
              }`}
            />
            {!collapsed && (
              <span className="text-sm font-bold leading-tight hover:text-white/90 transition-colors duration-200">
                {institution?.name || "যশোর কালেক্টরেট স্কুল,যশোর"}
              </span>
            )}
          </Link>
        </div>
        <button
          onClick={toggleSidebar}
          className="absolute -right-3 top-1/2 transform -translate-y-1/2 bg-white text-[#C7A36F] rounded-full shadow-lg border-2 border-[#C7A36F] hover:bg-[#f8f4ef] hover:scale-110 hover:shadow-xl w-6 h-6 flex items-center justify-center transition-all duration-300 ease-in-out"
          title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {collapsed ? "➡️" : "⬅️"}
        </button>
      </div>

      {/* 🟫 Middle Section */}
      <div className="flex-grow px-2 py-4 overflow-hidden space-y-2 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
        {/* 🔸 Site Config Menu */}
        <div>
          <button
            onClick={() => setSiteMenuOpen(!siteMenuOpen)}
            className={menuButtonStyle(siteMenuOpen)}
            title="সাইট কনফিগারেশন"
          >
            <MdSettings
              className={`text-xl transition-transform duration-300 ${
                siteMenuOpen ? "rotate-180" : ""
              }`}
            />
            {!collapsed && <span>সাইট কনফিগারেশন</span>}
            {!collapsed && (
              <span
                className={`ml-auto transition-transform duration-300 ${
                  siteMenuOpen ? "rotate-180" : ""
                }`}
              >
                {siteMenuOpen ? <MdExpandLess /> : <MdExpandMore />}
              </span>
            )}
          </button>

          <div
            className={`transition-all duration-500 ease-in-out overflow-hidden ${
              siteMenuOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
            } ${collapsed ? "pl-0" : "pl-4"}`}
          >
            <div className="space-y-1 pt-2">
              <NavLink to="/dashboard/college-info" className={navLinkStyle}>
                <PiBuildingsDuotone className="text-lg transition-transform duration-200 group-hover:scale-110" />
                {!collapsed && "স্কুল তথ্য"}
              </NavLink>
              <NavLink to="/dashboard/principal-info" className={navLinkStyle}>
                <FaUserTie className="text-lg transition-transform duration-200 group-hover:scale-110" />
                {!collapsed && "প্রধান শিক্ষক/সহকারী প্রধান শিক্ষক"}
              </NavLink>
              <NavLink to="/dashboard/add-committee" className={navLinkStyle}>
                <FaUserTie className="text-lg transition-transform duration-200 group-hover:scale-110" />
                {!collapsed && "কমিটি সদস্য"}
              </NavLink>
              <NavLink to="/dashboard/contact-list" className={navLinkStyle}>
                <FiPhone className="text-lg transition-transform duration-200 group-hover:scale-110" />
                {!collapsed && "যোগাযোগ"}
              </NavLink>
              <NavLink to="/dashboard/gallery-upload" className={navLinkStyle}>
                <FaImages className="text-lg transition-transform duration-200 group-hover:scale-110" />
                {!collapsed && "গ্যালারি ছবি"}
              </NavLink>
              <NavLink to="/dashboard/add-class" className={navLinkStyle}>
                <FaImages className="text-lg transition-transform duration-200 group-hover:scale-110" />
                {!collapsed && "শ্রেণি যোগ করুন"}
              </NavLink>
              <NavLink to="/dashboard/add-subject" className={navLinkStyle}>
                <FaImages className="text-lg transition-transform duration-200 group-hover:scale-110" />
                {!collapsed && "বিষয় যোগ করুন"}
              </NavLink>
            </div>
          </div>
        </div>

        {/* 🔸 Notice */}
        <NavLink to="/dashboard/add-notices" className={navLinkStyle}>
          <BsClipboardData className="text-lg transition-transform duration-200 group-hover:scale-110" />
          {!collapsed && "নোটিশ"}
        </NavLink>

        {/* 🔸 Default Info */}
        <div>
          <button
            onClick={() => setDefaultMenuOpen(!defaultMenuOpen)}
            className={menuButtonStyle(defaultMenuOpen)}
            title="ডিফল্ট"
          >
            <MdSettings
              className={`text-xl transition-transform duration-300 ${
                defaultMenuOpen ? "rotate-180" : ""
              }`}
            />
            {!collapsed && <span>ডিফল্ট</span>}
            {!collapsed && (
              <span
                className={`ml-auto transition-transform duration-300 ${
                  defaultMenuOpen ? "rotate-180" : ""
                }`}
              >
                {defaultMenuOpen ? <MdExpandLess /> : <MdExpandMore />}
              </span>
            )}
          </button>

          <div
            className={`transition-all duration-500 ease-in-out overflow-hidden ${
              defaultMenuOpen
                ? "max-h-[500px] opacity-100"
                : "max-h-0 opacity-0"
            } ${collapsed ? "pl-0" : "pl-4"}`}
          >
            <div className="space-y-1 pt-2">
              <NavLink
                to="/dashboard/student-info-form"
                className={navLinkStyle}
              >
                <FaUserGraduate className="text-lg transition-transform duration-200 group-hover:scale-110" />
                {!collapsed && "শিক্ষার্থীর তথ্য "}
              </NavLink>
              <NavLink
                to="/dashboard/teacher-info-form"
                className={navLinkStyle}
              >
                <FaChalkboardTeacher className="text-lg transition-transform duration-200 group-hover:scale-110" />
                {!collapsed && "শিক্ষকের তথ্য"}
              </NavLink>
              <NavLink to="/dashboard/staff-info-form" className={navLinkStyle}>
                <RiTeamFill className="text-lg transition-transform duration-200 group-hover:scale-110" />
                {!collapsed && "কর্মচারীর তথ্য"}
              </NavLink>
            </div>
          </div>
        </div>

        {/* 🔸 Academic Menu */}
        <div>
          <button
            onClick={() => setAcademicMenuOpen(!academicMenuOpen)}
            className={menuButtonStyle(academicMenuOpen)}
            title="একাডেমিক"
          >
            <FaUniversity
              className={`text-xl transition-transform duration-300 ${
                academicMenuOpen ? "rotate-12" : ""
              }`}
            />
            {!collapsed && <span>একাডেমিক</span>}
            {!collapsed && (
              <span
                className={`ml-auto transition-transform duration-300 ${
                  academicMenuOpen ? "rotate-180" : ""
                }`}
              >
                {academicMenuOpen ? <MdExpandLess /> : <MdExpandMore />}
              </span>
            )}
          </button>

          <div
            className={`transition-all duration-500 ease-in-out overflow-hidden ${
              academicMenuOpen
                ? "max-h-[500px] opacity-100"
                : "max-h-0 opacity-0"
            } ${collapsed ? "pl-0" : "pl-4"}`}
          >
            <div className="space-y-1 pt-2">
              <NavLink to="/dashboard/class-routine" className={navLinkStyle}>
                <FaRegCalendarAlt className="text-lg transition-transform duration-200 group-hover:scale-110" />
                {!collapsed && "ক্লাস রুটিন "}
              </NavLink>

              <NavLink to="/dashboard/result-manager" className={navLinkStyle}>
                <FaRegCalendarAlt className="text-lg transition-transform duration-200 group-hover:scale-110" />
                {!collapsed && "ফলাফল"}
              </NavLink>
            </div>
          </div>
        </div>
      </div>

      {/* 🟫 Bottom Section */}
      <div className="px-2 py-4 border-t border-white/20 space-y-1">
        <NavLink to="/" className={navLinkStyle}>
          <AiFillHome className="text-lg transition-transform duration-200 group-hover:scale-110" />
          {!collapsed && "হোম"}
        </NavLink>
        <button
          onClick={handleLogout}
          className={`flex items-center gap-2 px-3 py-2.5 mx-1 w-full rounded-lg transition-all duration-300 ease-in-out text-white hover:bg-red-500/20 hover:text-red-100 hover:transform hover:scale-105 hover:shadow-md relative overflow-hidden group ${
            collapsed ? "justify-center" : ""
          }
          before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-red-500/20 before:to-transparent 
          before:translate-x-[-100%] hover:before:translate-x-[100%] before:transition-transform before:duration-700`}
          title="লগআউট"
        >
          <IoIosLogOut className="text-lg transition-transform duration-200 group-hover:scale-110" />
          {!collapsed && <span>লগআউট</span>}
        </button>
      </div>
    </aside>
  );
}
