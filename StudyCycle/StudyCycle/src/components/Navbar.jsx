import {
  Home,
  Compass,
  PlusCircle,
  MessageCircle,
  UserRound,
  ShoppingCart
} from "lucide-react";

function Navbar({ currentPage, setCurrentPage }) {
  const navItems = [
    { name: "Home", label: "Home", icon: Home },
    { name: "Browse", label: "Browse", icon: Compass },
    { name: "CreateListing", label: "Sell", icon: PlusCircle },
    { name: "Messages", label: "Messages", icon: MessageCircle },
    { name: "Profile", label: "Profile", icon: UserRound }
  ];

  return (
    <>
      {/* Desktop Navbar */}
      <nav className="hidden md:flex items-center justify-between px-10 py-5 bg-white border-b border-gray-100">

        <h1
          onClick={() => setCurrentPage("Home")}
          className="text-2xl font-bold text-purple-700 cursor-pointer"
        >
          StudyCycle
        </h1>

        <div className="flex items-center gap-8">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                onClick={() => setCurrentPage(item.name)}
                className={`flex items-center gap-2 text-sm font-medium transition ${
                  currentPage === item.name
                    ? "text-purple-700"
                    : "text-gray-500 hover:text-purple-700"
                }`}
              >
                <Icon size={17} />
                {item.label}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => setCurrentPage("Cart")}
          className="relative p-2 text-gray-700 hover:text-purple-700"
        >
          <ShoppingCart size={22} />
        </button>
      </nav>

      {/* Mobile Top Bar */}
      <nav className="md:hidden flex items-center justify-between px-5 py-4 bg-white">
        <h1 className="text-xl font-bold text-purple-700">
          StudyCycle
        </h1>

        <button
          onClick={() => setCurrentPage("Cart")}
          className="text-gray-700"
        >
          <ShoppingCart size={23} />
        </button>
      </nav>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex items-center gap-1 px-2 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] z-50">

        {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                onClick={() => setCurrentPage(item.name)}
                aria-current={currentPage === item.name ? "page" : undefined}
                className={`flex min-w-0 flex-1 flex-col items-center gap-1 text-[10px] sm:text-xs ${
                  currentPage === item.name
                    ? "text-purple-700"
                    : "text-gray-400"
                }`}
              >
                <Icon size={22} />
                {item.label}
              </button>
            );
          })}
      </nav>
    </>
  );
}

export default Navbar;
