
import { useState } from "react";
import {
  BookOpen,
  Mail,
  Lock,
  ArrowLeft,
  Eye,
  EyeOff
} from "lucide-react";

function Login({ setCurrentPage, onLogin }) {
  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed.");
      }

      if (!data.session?.access_token) {
        throw new Error(
          "No login session was returned. Please confirm your email address and try again."
        );
      }

      // Save the login session
      localStorage.setItem(
        "studycycle_token",
        data.session.access_token
      );

      localStorage.setItem(
        "studycycle_user",
        JSON.stringify(data.user)
      );

      // Update the application
      onLogin(data.user);

    } catch (err) {
      setError(
        err instanceof TypeError
          ? "Unable to reach the login server. Make sure the backend is running with `npm run dev` in the server folder."
          : err.message || "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-purple-50 flex items-center justify-center px-5 py-10">

      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8">

        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="bg-purple-600 text-white p-2 rounded-xl">
            <BookOpen size={24} />
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            Study<span className="text-purple-600">Cycle</span>
          </h1>
        </div>

        {/* Heading */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            Welcome back!
          </h2>

          <p className="text-gray-500 text-sm mt-2">
            Log in to continue your StudyCycle journey.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address
            </label>

            <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-purple-500">
              <Mail size={19} className="text-gray-400" />

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full outline-none text-sm bg-transparent"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>

            <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-purple-500">
              <Lock size={19} className="text-gray-400" />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="w-full outline-none text-sm bg-transparent"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-gray-400 hover:text-purple-600"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>

          {/* Forgot Password */}
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setError("Password recovery will be added soon.")}
              className="text-sm font-semibold text-purple-600 hover:text-purple-800"
            >
              Forgot password?
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <p className="text-red-500 text-sm bg-red-50 p-3 rounded-xl">
              {error}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 text-white py-3.5 rounded-xl font-semibold hover:bg-purple-700 transition shadow-lg shadow-purple-100 disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Log In"}
          </button>

        </form>

        {/* Register Link */}
        <p className="text-center text-sm text-gray-500 mt-8">
          Don't have an account?{" "}
          <button
            type="button"
            onClick={() => setCurrentPage("Register")}
            className="text-purple-600 font-semibold hover:text-purple-800"
          >
            Sign up
          </button>
        </p>

        {/* Back Button */}
        <button
          type="button"
          onClick={() => setCurrentPage("Welcome")}
          className="flex items-center justify-center gap-2 text-sm text-gray-400 hover:text-purple-600 mx-auto mt-6"
        >
          <ArrowLeft size={16} />
          Back to welcome page
        </button>

      </div>
    </div>
  );
}

export default Login;


