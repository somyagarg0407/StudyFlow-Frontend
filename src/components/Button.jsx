export default function Button({ children, variant = "primary", size = "md", className = "", onClick, icon: Icon, disabled = false }) {
  const variants = {
    primary: "bg-primary text-white hover:bg-blue-700 shadow-sm",
    secondary: "bg-white text-primary border border-primary hover:bg-primary-light",
    ghost: "bg-transparent text-gray-600 hover:bg-gray-100",
    danger: "bg-red-50 text-red-600 hover:bg-red-100 border border-red-200",
    dark: "bg-gray-900 text-white hover:bg-gray-800",
  };
  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center gap-2 rounded-xl font-medium transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-primary/30 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {Icon && <Icon size={size === "lg" ? 18 : 16} />}
      {children}
    </button>
  );
}
