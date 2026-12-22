import { useState, useEffect } from "react";

// Supabase
import supabase from "./supabase";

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
  const [currentPage, setCurrentPage] = useState("Welcome");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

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

  // Check existing session
  useEffect(() => {
    const checkSession = async () => {
      const { data, error } = await supabase.auth.getSession();

      if (error) {
        console.error("Session error:", error.message);
      }

      if (data.session) {
        setCurrentUser(data.session.user);
        setIsAuthenticated(true);
        setCurrentPage("Home");
      }

      setLoading(false);
    };

    checkSession();

    // Listen for authentication changes
    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setCurrentUser(session?.user || null);
      setIsAuthenticated(!!session);

      if (!session) {
        setCurrentPage("Welcome");
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // Login
  const handleLogin = () => {
    setCurrentPage("Home");
  };

  // Logout
  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Logout error:", error.message);
      return;
    }

    setCurrentUser(null);
    setIsAuthenticated(false);
    setCurrentPage("Welcome");
  };

  // Display selected page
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

  // Show loading screen while checking session
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-purple-50">
        <p className="text-purple-700 font-medium">
          Loading StudyCycle...
        </p>
      </div>
    );
  }

  // Protect private pages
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
      {isAuthenticated && (
        <Navbar
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      )}

      <main>{pageContent}</main>

      {isAuthenticated && (
        <Footer setCurrentPage={setCurrentPage} />
      )}
    </div>
  );
}

export default App;
