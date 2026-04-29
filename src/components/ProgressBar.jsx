export default function ProgressBar({ value = 0, max = 100, color = "bg-primary", className = "", height = "h-2" }) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className={`w-full bg-gray-200 rounded-full ${height} ${className}`}>
      <div
        className={`${color} rounded-full ${height} transition-all duration-500`}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
