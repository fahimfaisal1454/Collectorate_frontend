import { NavLink } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import { ChevronDown, User, LogOut, Settings } from 'lucide-react';
import logo from '../assets/jcslogo.png';
import { useUser } from "../Provider/UseProvider";
import useInstitutionInfo from '../utils/useInstituteInfo';

const menuItems = [
  { label: "হোম", path: "/" },
  { label: "একাডেমিক", path: "/academic", hasDropdown: true },
  { label: "শিক্ষক ও কর্মচারীবৃন্দ", path: "/teachers-and-staff" },
  { label: "ভর্তি", path: "/admission" },
  { label: "গ্যালারি", path: "/gallery" },
  { label: "নোটিশ", path: "/notices" },
  { label: "যোগাযোগ", path: "/contact" },
];

// Academic Dropdown Component
const AcademicMenu = () => {
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);
  const btnRef = useRef(null);

  // Close on outside click or Esc
  useEffect(() => {
    const onClick = (e) => {
      if (!panelRef.current || !btnRef.current) return;
      if (!panelRef.current.contains(e.target) && !btnRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onEsc = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  return (
    <div className="relative">
      {/* Trigger */}
      <button
        ref={btnRef}
        onClick={() => setOpen((s) => !s)}
        onMouseEnter={() => setOpen(true)}
        className="group inline-flex items-center gap-1 py-2 text-sm font-medium transition-all duration-200 hover:text-yellow-300 text-white"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="academic-menu"
      >
        একাডেমিক
        <ChevronDown
          className={`text-base transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Panel */}
      <div
        ref={panelRef}
        id="academic-menu"
        onMouseLeave={() => setOpen(false)}
        className={`absolute left-0 mt-2 w-56 transition-all duration-200 origin-top z-50
          ${open ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"}`}
      >
        {/* Arrow */}
        <div className="relative">
          <div className="absolute -top-2 left-6 h-4 w-4 rotate-45 bg-white border border-gray-200"></div>
        </div>

        {/* Content card */}
        <div
          className="relative z-10 rounded-xl border border-gray-200 bg-white shadow-xl ring-1 ring-black/5 overflow-hidden"
          role="menu"
          tabIndex={-1}
        >
          <div className="p-2 grid grid-cols-1 gap-1">
            <NavLink
              to="/result"
              className="flex flex-col px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
              onClick={() => setOpen(false)}
            >
              <span className="font-medium text-gray-900">ফলাফল</span>
              <span className="text-xs text-gray-500">পরীক্ষার ফলাফল দেখুন</span>
            </NavLink>
            <NavLink
              to="/routine"
              className="flex flex-col px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
              onClick={() => setOpen(false)}
            >
              <span className="font-medium text-gray-900">রুটিন</span>
              <span className="text-xs text-gray-500">ক্লাস ও পরীক্ষার সময়সূচী</span>
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
};

// User Profile Dropdown Component
const UserProfileMenu = ({ user, onLogout }) => {
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);
  const btnRef = useRef(null);

  // Close on outside click or Esc
  useEffect(() => {
    const onClick = (e) => {
      if (!panelRef.current || !btnRef.current) return;
      if (!panelRef.current.contains(e.target) && !btnRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onEsc = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  return (
    <div className="relative">
      {/* User Profile Button */}
      <button
        ref={btnRef}
        onClick={() => setOpen((s) => !s)}
        className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 rounded-full px-3 py-2 transition-all duration-200"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        {/* Profile Picture or User Icon */}
        {user.profile_picture ? (
          <img
            src={user.profile_picture}
            alt="Profile"
            className="h-8 w-8 rounded-full object-cover border-2 border-white/20"
          />
        ) : (
          <div className="h-8 w-8 rounded-full bg-yellow-400 flex items-center justify-center">
            <User className="h-4 w-4 text-black" />
          </div>
        )}
        
        {/* Username */}
        <span className="text-sm font-medium text-white hidden sm:block">
          {user.username}
        </span>
        
        {/* Expand Icon */}
        <ChevronDown
          className={`h-4 w-4 text-white transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Dropdown Panel */}
      <div
        ref={panelRef}
        className={`absolute right-0 mt-2 w-48 transition-all duration-200 origin-top-right z-50
          ${open ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"}`}
      >
        {/* Arrow */}
        <div className="relative">
          <div className="absolute -top-2 right-6 h-4 w-4 rotate-45 bg-white border border-gray-200"></div>
        </div>

        {/* Content card */}
        <div
          className="relative z-10 rounded-xl border border-gray-200 bg-white shadow-xl ring-1 ring-black/5 overflow-hidden"
          role="menu"
        >
          <div className="p-1">
            {/* User Info Header */}
            <div className="px-3 py-2 border-b border-gray-100">
              <p className="text-sm font-medium text-gray-900">{user.username}</p>
              <p className="text-xs text-gray-500">{user.email}</p>
              <p className="text-xs text-blue-600 font-medium">{user.role}</p>
            </div>

            {/* Menu Items */}
            <div className="py-1">
              {user.role === 'Admin' && (
                <NavLink
                  to="/dashboard"
                  className="flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={() => setOpen(false)}
                >
                  <Settings className="h-4 w-4 mr-2" />
                  Dashboard
                </NavLink>
              )}
              
              <button
                onClick={() => {
                  setOpen(false);
                  onLogout();
                }}
                className="w-full flex items-center px-3 py-2 text-sm text-red-700 hover:bg-red-50 transition-colors"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Navbar = () => {
  const { user, logout } = useUser(); // Assuming logout function exists in your provider
  const { info } = useInstitutionInfo();
  const institute = info[0] || {};

  const handleLogout = () => {
    // Call your logout function here
    logout();
  };

  return (
    <nav className="bg-[#0A1A43] text-white py-3 shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 flex justify-between items-center">
        
        <NavLink to="/" className="flex items-center space-x-3">
          <img
            src={institute.logo}
            alt="College Logo"
            className="h-14 w-14 object-contain rounded-full border-2 border-white"
          />
          <div className="leading-tight">
            <h1 className="text-lg font-bold text-slate-200 whitespace-nowrap">
              {institute.name || "যশোর কালেক্টরেট স্কুল"}
            </h1>
            <p className="text-sm text-slate-200">
              {institute.government_approval_date
                ? new Date(institute.government_approval_date).toLocaleDateString(
                    "bn-BD",
                    {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    }
                  )
                : "তারিখ নেই"}
            </p>
          </div>
        </NavLink>

        {/* Right side: Menu + User Profile/Login */}
        <div className="flex items-center space-x-6">
          {/* Menu */}
          <ul className="hidden md:flex items-center space-x-5 text-sm font-medium">
            {menuItems.map((item, idx) => (
              <li key={idx} className="flex items-center space-x-2">
                {idx !== 0 && <span className="text-gray-400">|</span>}
                
                {item.hasDropdown ? (
                  <AcademicMenu />
                ) : (
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `relative py-2 after:absolute after:bottom-0 after:left-0 after:w-0
                       after:h-0.5 after:bg-yellow-400 hover:after:w-full after:transition-all
                       after:duration-300 hover:text-yellow-300 transition-colors duration-300
                       ${isActive ? "text-yellow-400 after:w-full" : ""}`
                    }
                  >
                    {item.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>

          {/* User Profile or Login */}
          <div className="flex items-center space-x-3">
            {user ? (
              <UserProfileMenu user={user} onLogout={handleLogout} />
            ) : (
              <NavLink
                to="/login"
                className="bg-yellow-400 hover:bg-yellow-300 text-black font-semibold px-4 py-1.5 rounded-md text-sm transition"
              >
                Login
              </NavLink>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;