
function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
  disabled = false
}) {
  const baseStyle =
    "px-6 py-3 rounded-xl font-semibold text-sm transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-gradient-to-r from-purple-600 to-violet-500 text-white hover:shadow-lg hover:shadow-purple-200",

    secondary:
      "bg-purple-100 text-purple-700 hover:bg-purple-200",

    dark:
      "bg-gray-900 text-white hover:bg-gray-800",

    outline:
      "border border-purple-600 text-purple-700 hover:bg-purple-50"
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

export default Button;
