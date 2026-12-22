import { useState } from "react";
import {
  BookOpen,
  UserRound,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft
} from "lucide-react";

// Supabase
import supabase from "../supabase";

function Register({ setCurrentPage }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      // Create Supabase account
      const { data, error } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
        options: {
          data: {
            full_name: fullName.trim()
          }
        }
      });

      if (error) {
        throw error;
      }

      // Create student profile
      if (data.user) {
        const { error: profileError } = await supabase
          .from("profiles")
          .upsert({
            id: data.user.id,
            full_name: fullName.trim(),
            email: email.trim().toLowerCase()
          });

        if (profileError) {
          console.error("Profile error:", profileError.message);

          setMessage(
            "Your account was created, but your profile could not be set up. Please contact support."
          );

          return;
        }
      }

      // Registration success
      setMessage(
        data.session
          ? "Account created successfully! You can now continue to StudyCycle."
          : "Account created! Please check your email to confirm your account before logging in."
      );

      setFullName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");

    } catch (err) {
      setError(err.message || "Registration failed. Please try again.");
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
            Create an account
          </h2>

          <p className="text-gray-500 text-sm mt-2">
            Join StudyCycle and make studying more affordable.
          </p>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleRegister} className="space-y-4">

          {/* Full Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Full Name
            </label>

            <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-purple-500">
              <UserRound size={19} className="text-gray-400" />

              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full outline-none text-sm bg-transparent"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>
          </div>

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
                placeholder="Create a password"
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

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Confirm Password
            </label>

            <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-purple-500">
              <Lock size={19} className="text-gray-400" />

              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm your password"
                className="w-full outline-none text-sm bg-transparent"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                className="text-gray-400 hover:text-purple-600"
              >
                {showConfirmPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <p className="text-red-500 text-sm bg-red-50 p-3 rounded-xl">
              {error}
            </p>
          )}

          {/* Success Message */}
          {message && (
            <div className="text-green-700 text-sm bg-green-50 p-3 rounded-xl">
              {message}

              <button
                type="button"
                onClick={() => setCurrentPage("Login")}
                className="block font-semibold mt-2 text-purple-600 hover:text-purple-800"
              >
                Continue to Login
              </button>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 text-white py-3.5 rounded-xl font-semibold hover:bg-purple-700 transition shadow-lg shadow-purple-100 mt-3 disabled:opacity-60"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

        </form>

        {/* Login Link */}
        <p className="text-center text-sm text-gray-500 mt-7">
          Already have an account?{" "}
          <button
            type="button"
            onClick={() => setCurrentPage("Login")}
            className="text-purple-600 font-semibold hover:text-purple-800"
          >
            Log in
          </button>
        </p>

        {/* Back Button */}
        <button
          type="button"
          onClick={() => setCurrentPage("Welcome")}
          className="flex items-center justify-center gap-2 text-sm text-gray-400 hover:text-purple-600 mx-auto mt-5"
        >
          <ArrowLeft size={16} />
          Back to welcome page
        </button>

      </div>
    </div>
  );
}

export default Register;


