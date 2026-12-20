import { useState } from "react";
import {
  Bell,
  Lock,
  ShieldCheck,
  LogOut,
  UserRound,
  Mail,
  ChevronRight
} from "lucide-react";
import Button from "../components/Buttons";

function Settings({ setCurrentPage, onLogout }) {
  const [notifications, setNotifications] = useState(true);
  const [emailUpdates, setEmailUpdates] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 p-5 md:p-10">
      <div className="max-w-4xl mx-auto">

        {/* Page Heading */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Settings
          </h1>
          <p className="text-gray-500 mt-2">
            Manage your account preferences and security.
          </p>
        </div>

        {/* Account Settings */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
              <UserRound size={22} />
            </div>

            <div>
              <h2 className="font-semibold text-gray-900">Account</h2>
              <p className="text-sm text-gray-500">
                Your personal account information
              </p>
            </div>
          </div>

          <button
            onClick={() => setCurrentPage("Profile")}
            className="w-full flex items-center justify-between py-4 border-t border-gray-100 text-left"
          >
            <div>
              <p className="font-medium text-gray-800">Personal Information</p>
              <p className="text-sm text-gray-500 mt-1">
                Update your name, email and profile details.
              </p>
            </div>

            <ChevronRight size={20} className="text-gray-400" />
          </button>
        </div>

        {/* Notification Settings */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
              <Bell size={22} />
            </div>

            <div>
              <h2 className="font-semibold text-gray-900">Notifications</h2>
              <p className="text-sm text-gray-500">
                Choose what updates you want to receive.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between py-4 border-t border-gray-100">
            <div>
              <p className="font-medium text-gray-800">App Notifications</p>
              <p className="text-sm text-gray-500 mt-1">
                Receive updates about messages and listings.
              </p>
            </div>

            <input
              type="checkbox"
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
              className="w-5 h-5 accent-purple-600 cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between py-4 border-t border-gray-100">
            <div>
              <p className="font-medium text-gray-800">Email Updates</p>
              <p className="text-sm text-gray-500 mt-1">
                Receive StudyCycle updates through email.
              </p>
            </div>

            <input
              type="checkbox"
              checked={emailUpdates}
              onChange={(e) => setEmailUpdates(e.target.checked)}
              className="w-5 h-5 accent-purple-600 cursor-pointer"
            />
          </div>
        </div>

        {/* Security Settings */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
              <ShieldCheck size={22} />
            </div>

            <div>
              <h2 className="font-semibold text-gray-900">Security</h2>
              <p className="text-sm text-gray-500">
                Keep your account safe.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between py-4 border-t border-gray-100">
            <div className="flex items-center gap-3">
              <Lock size={20} className="text-gray-400" />

              <div>
                <p className="font-medium text-gray-800">Password</p>
                <p className="text-sm text-gray-500 mt-1">
                  Change your account password.
                </p>
              </div>
            </div>

            <button
              onClick={() => alert("Password changing will be connected later.")}
              className="text-sm font-semibold text-purple-700 hover:text-purple-900"
            >
              Change
            </button>
          </div>

          <div className="flex items-center justify-between py-4 border-t border-gray-100">
            <div className="flex items-center gap-3">
              <Mail size={20} className="text-gray-400" />

              <div>
                <p className="font-medium text-gray-800">Email Address</p>
                <p className="text-sm text-gray-500 mt-1">
                  Manage your registered email.
                </p>
              </div>
            </div>

            <button
              onClick={() => setCurrentPage("Profile")}
              className="text-sm font-semibold text-purple-700 hover:text-purple-900"
            >
              Manage
            </button>
          </div>
        </div>

        {/* Logout */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-semibold text-gray-900">Log Out</h2>
              <p className="text-sm text-gray-500 mt-1">
                Sign out of your StudyCycle account.
              </p>
            </div>

            <Button variant="outline" onClick={onLogout}>
              <span className="flex items-center gap-2">
                <LogOut size={17} />
                Log Out
              </span>
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Settings;