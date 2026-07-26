export default function IconBadge({ icon, title, description, className = "" }) {
  return (
    <div className={`glass-card rounded-xl p-5 hover:scale-105 transition-all duration-300 group ${className}`}>
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-teal/20 text-accent-teal transition duration-500 group-hover:scale-110">
        {icon}
      </div>
      <h3 className="mt-4 text-lg font-bold text-white transition duration-300 group-hover:text-accent-teal">{title}</h3>
      <p className="mt-2 text-sm text-[#EDEDCE]/70 transition duration-300">{description}</p>
    </div>
  );
}
