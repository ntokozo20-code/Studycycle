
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
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/Ordersuccessful";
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

  // Selected product and previous page
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [previousPage, setPreviousPage] = useState("Browse");
  const [initialConversationId, setInitialConversationId] = useState(null);

  // Shopping cart
  const [cartItems, setCartItems] = useState([]);
  const [favoriteIds, setFavoriteIds] = useState([]);

  // Order information
  const [currentOrder, setCurrentOrder] = useState(null);

  // Handle product selection
  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setPreviousPage(currentPage);
    setCurrentPage("ProductDetails");
  };

  const openConversation = (conversationId) => {
    setInitialConversationId(conversationId);
    setCurrentPage("Messages");
  };

  // Add product to cart
  const addToCart = (product) => {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...currentItems,
        {
          ...product,
          quantity: 1
        }
      ];
    });

    setCurrentPage("Cart");
  };

  const toggleFavorite = (productId) => {
    setFavoriteIds((currentIds) =>
      currentIds.includes(productId)
        ? currentIds.filter((id) => id !== productId)
        : [...currentIds, productId]
    );
  };

  // Pages that require login
  const protectedPages = [
    "Home",
    "Browse",
    "ProductDetails",
    "Cart",
    "Checkout",
    "OrderSuccess",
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
        setSelectedProduct(null);
        setInitialConversationId(null);
        setCartItems([]);
        setFavoriteIds([]);
        setCurrentOrder(null);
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
    setSelectedProduct(null);
    setInitialConversationId(null);
    setCartItems([]);
    setFavoriteIds([]);
    setCurrentOrder(null);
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
        return (
          <Home
            {...pageProps}
            onProductClick={handleProductClick}
            favoriteIds={favoriteIds}
            onToggleFavorite={toggleFavorite}
          />
        );

      case "Browse":
        return (
          <Browse
            {...pageProps}
            onProductClick={handleProductClick}
            favoriteIds={favoriteIds}
            onToggleFavorite={toggleFavorite}
          />
        );

      case "ProductDetails":
        return (
          <ProductDetails
            {...pageProps}
            product={selectedProduct}
            previousPage={previousPage}
            onAddToCart={addToCart}
            isFavorite={
              selectedProduct
                ? favoriteIds.includes(selectedProduct.id)
                : false
            }
            onToggleFavorite={toggleFavorite}
            onOpenConversation={openConversation}
          />
        );

      case "Cart":
        return (
          <Cart
            {...pageProps}
            cartItems={cartItems}
            setCartItems={setCartItems}
          />
        );

      case "Checkout":
        return (
          <Checkout
            {...pageProps}
            cartItems={cartItems}
            setCartItems={setCartItems}
            setCurrentOrder={setCurrentOrder}
          />
        );

      case "OrderSuccess":
        return (
          <OrderSuccess
            {...pageProps}
            order={currentOrder}
          />
        );

      case "CreateListing":
        return <CreateListing {...pageProps} />;

      case "MyListings":
        return <MyListings {...pageProps} />;

      case "Messages":
        return (
          <Messages
            {...pageProps}
            initialConversationId={initialConversationId}
          />
        );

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
    <div className={`min-h-screen bg-purple-50/30 ${
      isAuthenticated ? "pb-20 md:pb-0" : ""
    }`}>
      {isAuthenticated && (
        <Navbar
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      )}

      <main className="min-w-0">{pageContent}</main>

      {isAuthenticated && (
        <Footer setCurrentPage={setCurrentPage} />
      )}
    </div>
  );
}

export default App;

