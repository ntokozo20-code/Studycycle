
function ProtectedRoute({ isAuthenticated, children }) {
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-5 text-center">
        <div className="bg-purple-100 text-purple-700 p-5 rounded-2xl mb-5">
          <h1 className="text-3xl font-bold">StudyCycle</h1>
        </div>

        <h2 className="text-2xl font-bold text-gray-900">
          Login Required
        </h2>

        <p className="text-gray-500 mt-2 max-w-sm">
          You need to log in to access this page.
          Please sign in to continue.
        </p>

        <button
          onClick={() => window.location.href = "/"}
          className="mt-6 px-6 py-3 rounded-xl bg-purple-600 text-white font-semibold hover:bg-purple-700 transition"
        >
          Return to Login
        </button>
      </div>
    );
  }

  return children;
}

export default ProtectedRoute;
