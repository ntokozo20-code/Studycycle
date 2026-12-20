
import { useState } from "react";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Welcome from "./pages/Welcome";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Browse from "./pages/Browse";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import CreateListing from "./pages/CreateListing";
import MyListings from "./pages/MyListings";
import Messages from "./pages/Messages";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  // Current page
  const [currentPage, setCurrentPage] = useState("Welcome");

  // Authentication
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Pages that require login
  const protectedPages = [
    "Home",
    "Browse",
    "ProductDetails",
    "Cart",
    "CreateListing",
    "MyListings",
    "Messages",
    "Profile",
    "Settings",
    "AdminDashboard"
  ];

  // Login
  const handleLogin = (user) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
    setCurrentPage("Home");
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("studycycle_token");
    localStorage.removeItem("studycycle_user");

    setCurrentUser(null);
    setIsAuthenticated(false);
    setCurrentPage("Welcome");
  };

  // Display the selected page
  const renderPage = () => {
    const pageProps = {
      setCurrentPage,
      currentUser
    };

    switch (currentPage) {
      case "Welcome":
        return <Welcome {...pageProps} />;

      case "Login":
        return <Login {...pageProps} onLogin={handleLogin} />;

      case "Register":
        return <Register {...pageProps} />;

      case "Home":
        return <Home {...pageProps} />;

      case "Browse":
        return <Browse {...pageProps} />;

      case "ProductDetails":
        return <ProductDetails {...pageProps} />;

      case "Cart":
        return <Cart {...pageProps} />;

      case "CreateListing":
        return <CreateListing {...pageProps} />;

      case "MyListings":
        return <MyListings {...pageProps} />;

      case "Messages":
        return <Messages {...pageProps} />;

      case "Profile":
        return <Profile {...pageProps} />;

      case "Settings":
        return (
          <Settings
            {...pageProps}
            onLogout={handleLogout}
          />
        );

      case "AdminDashboard":
        return <AdminDashboard {...pageProps} />;

      default:
        return <Welcome {...pageProps} />;
    }
  };

  // Check whether the selected page requires authentication
  const pageContent = protectedPages.includes(currentPage) ? (
    <ProtectedRoute
      isAuthenticated={isAuthenticated}
      onLogin={() => setCurrentPage("Login")}
    >
      {renderPage()}
    </ProtectedRoute>
  ) : (
    renderPage()
  );

  return (
    <div className="min-h-screen bg-purple-50/30">

      {/* Navigation */}
      {isAuthenticated && (
        <Navbar
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      )}

      {/* Main Content */}
      <main>
        {pageContent}
      </main>

      {/* Footer */}
      {isAuthenticated && (
        <Footer setCurrentPage={setCurrentPage} />
      )}

    </div>
  );
}

export default App;
