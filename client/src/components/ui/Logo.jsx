import logo1 from "../../assets/Logo1.png";

// Main Logo Icon Component
export default function Logo({ className = "", size = 48, alt = "Ready4Hire logo" }) {
    return (
        <img 
            src={logo1} 
            alt={alt} 
            style={{ height: size, width: "auto" }} 
            className={className} 
        />
    );
}

// Vertical layout for hero sections
export function LogoWithWordmark({ className = "", iconSize = 64 }) {
    return (
        <div className={`flex flex-col items-center gap-3 ${className}`}>
            <img 
                src={logo1} 
                alt="Ready4Hire" 
                style={{ height: iconSize, width: "auto" }} 
                className="hover:scale-105 transition-transform duration-300"
            />
        </div>
    );
}

// Horizontal layout for navbar
export function LogoHorizontal({ className = "", iconSize = 40 }) {
    return (
        <div className={`flex items-center gap-2 ${className}`}>
            <img 
                src={logo1} 
                alt="Ready4Hire" 
                style={{ height: iconSize, width: "auto" }} 
                className="hover:opacity-90 transition-opacity"
            />
        </div>
    );
}

// Compact icon
export function LogoCompact({ className = "", size = 40 }) {
    return (
        <img 
            src={logo1} 
            alt="Ready4Hire" 
            style={{ height: size, width: "auto" }} 
            className={className} 
        />
    );
}
