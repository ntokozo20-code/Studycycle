import { BookOpen, ArrowRight, Clock3, Recycle, Search, Tag } from "lucide-react";

function Welcome({ setCurrentPage }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-violet-100 flex flex-col">
      
      {/* Header */}
      <nav className="flex items-center justify-between px-6 md:px-12 py-6">
        <div className="flex items-center gap-2">
          <div className="bg-purple-600 text-white p-2 rounded-xl">
            <BookOpen size={23} />
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            Study<span className="text-purple-600">Cycle</span>
          </h1>
        </div>

        <button
          onClick={() => setCurrentPage("Login")}
          className="text-sm font-semibold text-gray-600 hover:text-purple-700"
        >
          Log in
        </button>
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">

          {/* Left Side */}
          <div>
            <span className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Recycle size={16} />
              Learn more. Spend less.
            </span>

            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
              Give your study materials a{" "}
              <span className="text-purple-600">second life.</span>
            </h2>

            <p className="text-gray-500 text-lg mt-6 leading-relaxed">
              Buy, sell and rent affordable textbooks, stationery and
              study resources from other students.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <button
                onClick={() => setCurrentPage("Register")}
                className="flex items-center justify-center gap-2 bg-purple-600 text-white px-7 py-4 rounded-xl font-semibold hover:bg-purple-700 transition shadow-lg shadow-purple-200"
              >
                Get Started
                <ArrowRight size={19} />
              </button>

              <button
                onClick={() => setCurrentPage("Login")}
                className="border border-gray-300 text-gray-700 px-7 py-4 rounded-xl font-semibold hover:bg-white transition"
              >
                I have an account
              </button>
            </div>

            <p className="text-xs text-gray-400 mt-6">
              A smarter way to share student resources.
            </p>
          </div>

          {/* Right Side Illustration */}
          <div className="relative px-2 py-4">
            <div className="absolute inset-0 rounded-[3rem] bg-purple-200 rotate-2"></div>
            <div className="relative bg-white rounded-3xl p-5 sm:p-7 shadow-xl border border-purple-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-purple-600 text-white p-2.5 rounded-xl">
                  <BookOpen size={24} />
                </div>
                <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-purple-700">
                  StudyCycle
                </h3>
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-gray-50 border border-gray-100 px-4 py-3 text-gray-400">
                <Search size={17} />
                <span className="text-sm">Find your next study essential</span>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="rounded-2xl border border-purple-100 bg-purple-50 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-wide text-purple-700">FOR RENT</span>
                    <Clock3 size={17} className="text-purple-500" />
                  </div>
                  <div className="mt-4 flex h-16 items-center justify-center rounded-xl bg-white">
                    <BookOpen size={34} className="text-purple-400" />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-gray-800">Textbooks</p>
                  <p className="mt-1 text-xs text-gray-500">Flexible student rentals</p>
                </div>

                <div className="rounded-2xl border border-green-100 bg-green-50 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-wide text-green-700">FOR SALE</span>
                    <Tag size={17} className="text-green-600" />
                  </div>
                  <div className="mt-4 flex h-16 items-center justify-center rounded-xl bg-white">
                    <BookOpen size={34} className="text-green-500" />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-gray-800">Study notes</p>
                  <p className="mt-1 text-xs text-gray-500">Great finds, lower prices</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="text-center text-xs text-gray-400 py-6">
        © 2026 StudyCycle. Built for students, by students.
      </footer>
    </div>
  );
}

export default Welcome;
