
import { BookOpen, Mail } from "lucide-react";

function Footer({ setCurrentPage }) {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-purple-600 p-2 rounded-xl">
                <BookOpen size={22} />
              </div>

              <h2 className="text-xl font-bold">StudyCycle</h2>
            </div>

            <p className="text-gray-400 text-sm leading-6">
              Making education more affordable by giving
              study materials a second life.
            </p>
          </div>

          {/* Marketplace */}
          <div>
            <h3 className="font-semibold mb-4">Marketplace</h3>

            <div className="flex flex-col gap-3 text-sm text-gray-400">
              <button
                onClick={() => setCurrentPage("Home")}
                className="text-left hover:text-purple-400 transition"
              >
                Home
              </button>

              <button
                onClick={() => setCurrentPage("Browse")}
                className="text-left hover:text-purple-400 transition"
              >
                Browse Products
              </button>

              <button
                onClick={() => setCurrentPage("CreateListing")}
                className="text-left hover:text-purple-400 transition"
              >
                Sell an Item
              </button>
            </div>
          </div>

          {/* Account */}
          <div>
            <h3 className="font-semibold mb-4">Your Account</h3>

            <div className="flex flex-col gap-3 text-sm text-gray-400">
              <button
                onClick={() => setCurrentPage("Profile")}
                className="text-left hover:text-purple-400 transition"
              >
                My Profile
              </button>

              <button
                onClick={() => setCurrentPage("MyListings")}
                className="text-left hover:text-purple-400 transition"
              >
                My Listings
              </button>

              <button
                onClick={() => setCurrentPage("Messages")}
                className="text-left hover:text-purple-400 transition"
              >
                Messages
              </button>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Stay Connected</h3>

            <p className="text-sm text-gray-400 mb-4">
              Have questions or suggestions? We'd love to hear from you.
            </p>

            <a
              href="mailto:support@studycycle.co.za"
              className="flex items-center gap-2 text-sm text-gray-300 hover:text-purple-400 transition"
            >
              <Mail size={17} />
              Contact Us
            </a>

            <div className="flex items-center gap-4 mt-5">
              <a href="#" aria-label="Instagram" className="text-gray-400 hover:text-purple-400">
                Instagram
              </a>

              <a href="#" aria-label="Facebook" className="text-gray-400 hover:text-purple-400">
                Facebook
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} StudyCycle. All rights reserved.
          </p>

          <p className="text-xs text-gray-500">
            Give your study materials a second life.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
