import { useState } from "react";
import {
  UserRound,
  Mail,
  MapPin,
  GraduationCap,
  Package,
  ShoppingBag,
  Pencil,
  Camera
} from "lucide-react";

import Button from "../components/Buttons";

function getProfileFromUser(user) {
  const metadata = user?.user_metadata || {};

  return {
    name:
      metadata.full_name ||
      metadata.name ||
      user?.email?.split("@")[0] ||
      "Student",
    email: user?.email || "",
    institution: metadata.university || metadata.institution || "",
    location: metadata.location || "",
    course: metadata.course || ""
  };
}

function Profile({ setCurrentPage, currentUser }) {
  const [profile, setProfile] = useState(() =>
    getProfileFromUser(currentUser)
  );

  const [editing, setEditing] = useState(false);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    setEditing(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 px-5 md:px-10 py-8">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="mb-8">
          <p className="text-purple-600 text-sm font-semibold">
            YOUR ACCOUNT
          </p>

          <h1 className="text-3xl font-bold text-gray-900 mt-2">
            My Profile
          </h1>

          <p className="text-gray-500 text-sm mt-2">
            Manage your personal and student information.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-7">

          {/* Profile Card */}
          <div className="bg-white border border-gray-100 rounded-3xl p-7 text-center h-fit">

            <div className="relative w-28 h-28 mx-auto">
              <div className="w-28 h-28 rounded-full bg-purple-100 flex items-center justify-center text-purple-700">
                <UserRound size={55} />
              </div>

              <button
                className="absolute bottom-0 right-0 bg-purple-600 text-white p-2 rounded-full border-4 border-white"
                aria-label="Change profile picture"
              >
                <Camera size={16} />
              </button>
            </div>

            <h2 className="text-xl font-bold text-gray-900 mt-5">
              {profile.name}
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              StudyCycle Student
            </p>

            <div className="border-t border-gray-100 mt-6 pt-6 grid grid-cols-2 gap-4">

              <div>
                <Package size={21} className="text-purple-600 mx-auto" />

                <p className="text-xl font-bold text-gray-900 mt-2">3</p>

                <p className="text-xs text-gray-400">Listings</p>
              </div>

              <div>
                <ShoppingBag size={21} className="text-purple-600 mx-auto" />

                <p className="text-xl font-bold text-gray-900 mt-2">5</p>

                <p className="text-xs text-gray-400">Purchases</p>
              </div>

            </div>

          </div>

          {/* Profile Information */}
          <div className="lg:col-span-2 bg-white border border-gray-100 rounded-3xl p-6 md:p-8">

            <div className="flex items-center justify-between mb-7">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Personal Information
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Your account details.
                </p>
              </div>

              {!editing && (
                <button
                  onClick={() => setEditing(true)}
                  className="flex items-center gap-2 text-purple-600 text-sm font-semibold hover:text-purple-800"
                >
                  <Pencil size={16} />
                  Edit
                </button>
              )}
            </div>

            <form onSubmit={handleSave} className="space-y-5">

              {/* Full Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name
                </label>

                <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3">
                  <UserRound size={18} className="text-gray-400" />

                  <input
                    type="text"
                    name="name"
                    value={profile.name}
                    onChange={handleChange}
                    disabled={!editing}
                    className="w-full outline-none text-sm bg-transparent disabled:text-gray-500"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>

                <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3">
                  <Mail size={18} className="text-gray-400" />

                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleChange}
                    disabled={!editing}
                    className="w-full outline-none text-sm bg-transparent disabled:text-gray-500"
                  />
                </div>
              </div>

              {/* Institution */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Institution
                </label>

                <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3">
                  <GraduationCap size={18} className="text-gray-400" />

                  <input
                    type="text"
                    name="institution"
                    value={profile.institution}
                    onChange={handleChange}
                    disabled={!editing}
                    className="w-full outline-none text-sm bg-transparent disabled:text-gray-500"
                  />
                </div>
              </div>

              {/* Course and Location */}
              <div className="grid sm:grid-cols-2 gap-5">

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Course
                  </label>

                  <input
                    type="text"
                    name="course"
                    value={profile.course}
                    onChange={handleChange}
                    disabled={!editing}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none disabled:text-gray-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Location
                  </label>

                  <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-3">
                    <MapPin size={17} className="text-gray-400" />

                    <input
                      type="text"
                      name="location"
                      value={profile.location}
                      onChange={handleChange}
                      disabled={!editing}
                      className="w-full outline-none text-sm bg-transparent disabled:text-gray-500"
                    />
                  </div>
                </div>

              </div>

              {/* Save / Cancel */}
              {editing && (
                <div className="flex gap-3 pt-4">
                  <Button type="submit">
                    Save Changes
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setEditing(false)}
                  >
                    Cancel
                  </Button>
                </div>
              )}

            </form>

          </div>

        </div>

        {/* Quick Links */}
        <div className="grid sm:grid-cols-2 gap-4 mt-7">

          <button
            onClick={() => setCurrentPage("MyListings")}
            className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center justify-between hover:border-purple-300 transition"
          >
            <div className="flex items-center gap-3">
              <Package className="text-purple-600" size={22} />

              <span className="font-semibold text-gray-800">
                Manage My Listings
              </span>
            </div>

            <span className="text-purple-600">→</span>
          </button>

          <button
            onClick={() => setCurrentPage("Settings")}
            className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center justify-between hover:border-purple-300 transition"
          >
            <div className="flex items-center gap-3">
              <UserRound className="text-purple-600" size={22} />

              <span className="font-semibold text-gray-800">
                Account Settings
              </span>
            </div>

            <span className="text-purple-600">→</span>
          </button>

        </div>

      </div>
    </div>
  );
}

export default Profile;
