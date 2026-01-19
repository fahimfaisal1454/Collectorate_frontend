import { useState } from "react";

import { useNavigate, Link } from "react-router-dom";

import { Eye, EyeOff } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import AxiosInstance from "../../components/AxiosInstance";
import { useUser } from "../../Provider/UseProvider";

import useInstitutionInfo from "../../utils/useInstituteInfo"; 

const Login = () => {
  const [form, setForm] = useState({ username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { refreshUser } = useUser();

 const { info } = useInstitutionInfo(); // Assuming useInstitutionInfo is imported

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await AxiosInstance.post("token/", form);
      localStorage.setItem("access_token", res.data.access);
       refreshUser();
      toast.success("Login successful!");
      navigate("/"); // ✅ এখন redirect ঠিকঠাক হবে
    } catch (err) {
      console.error("Login error:", err.response?.data);
      toast.error(err.response?.data?.detail || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-sm mx-auto mt-10 p-5 shadow-lg border border-gray-300 rounded-md bg-white dark:bg-gray-900">
      <Toaster />
      
      <div className="flex justify-center mb-3">
        {info.map((item) => (
          <img
            key={item.id}
            src={item.logo}
            alt="School Logo"
            className="h-14"
          />
        ))}
      </div>

      <h2 className="text-xl font-semibold text-center mb-4 text-gray-700 dark:text-gray-200">
        Login
      </h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block text-sm text-gray-600 dark:text-gray-300">
            Username
          </label>
          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            required
            placeholder="john_doe"
            className="mt-1 w-full px-3 py-1.5 rounded-md border border-gray-300 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring focus:ring-blue-200 dark:bg-gray-800 dark:text-gray-200 dark:border-gray-600"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 dark:text-gray-300">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              placeholder="********"
              className="mt-1 w-full px-3 py-1.5 rounded-md border border-gray-300 text-sm text-gray-700 placeholder-gray-400 pr-10 focus:outline-none focus:ring focus:ring-blue-200 dark:bg-gray-800 dark:text-gray-200 dark:border-gray-600"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2 top-1/2 transform -translate-y-1/2"
            >
              {showPassword ? (
                <EyeOff size={18} className="text-gray-500" />
              ) : (
                <Eye size={18} className="text-gray-500" />
              )}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full text-sm bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <p className="text-sm text-center mt-4 text-gray-600 dark:text-gray-300">
        Don't have an account?{" "}
        <Link
          to="/register"
          className="text-blue-600 hover:underline font-medium"
        >
          Register here
        </Link>
      </p>
    </div>
  );
};

export default Login;
