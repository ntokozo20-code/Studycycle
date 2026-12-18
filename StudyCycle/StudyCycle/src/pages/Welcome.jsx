import { BookOpen, ArrowRight, Recycle } from "lucide-react";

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
        <div className="max-w-5xl w-full grid md:grid-cols-2 gap-12 items-center">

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
          <div className="relative">
            <div className="bg-purple-200 rounded-[3rem] p-8 md:p-12 rotate-2">
              <div className="bg-white rounded-3xl p-8 shadow-xl -rotate-2">
                <div className="flex items-center justify-center bg-purple-100 rounded-2xl h-56">
                  <BookOpen size={110} className="text-purple-600" />
                </div>

                <div className="mt-6">
                  <div className="h-4 bg-gray-100 rounded-full w-3/4"></div>
                  <div className="h-3 bg-gray-100 rounded-full w-1/2 mt-3"></div>
                </div>

                <div className="flex items-center justify-between mt-6">
                  <span className="text-sm font-semibold text-gray-700">
                    Student resources
                  </span>

                  <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-2 rounded-full">
                    Affordable
                  </span>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-4 bg-white shadow-lg rounded-2xl px-5 py-4">
              <p className="text-xs text-gray-400">Smart student shopping</p>
              <p className="font-bold text-purple-700">Save while you study!</p>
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
