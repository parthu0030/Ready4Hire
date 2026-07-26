export default function Stat({ value, label, className = "" }) {
  return (
    <div className={`glass-card rounded-xl p-4 text-left ${className}`}>
      <p className="text-3xl font-bold text-accent-teal">{value}</p>
      <p className="text-xs text-on-surface-variant/80 mt-1">{label}</p>
    </div>
  );
}
