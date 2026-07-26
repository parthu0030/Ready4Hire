import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Container from "../ui/Container";
import { LogoHorizontal, LogoCompact } from "../ui/Logo";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Overview", to: "/landing" },
  { label: "How It Works", to: "/how-it-works" },
  { label: "Resume", to: "/resume" },
  { label: "Interview", to: "/interview" },
];

export default function SiteShell() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, firebaseUser, logout } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);

  // Get user initials from name
  const getInitials = (name) => {
    if (!name) return "U";
    const parts = name.trim().split(" ");
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    }
    return parts[0][0].toUpperCase();
  };

  return (
    <div className="min-h-screen bg-background-deep text-[#EDEDCE] flex flex-col">
      <header className="fixed top-0 left-0 right-0 z-50 h-[64px] border-b border-outline-variant/30 bg-background-deep/85 backdrop-blur-xl shadow-lg flex items-center">
        <Container className="flex items-center justify-between h-full py-0">
          <NavLink to="/" className="flex items-center gap-3 group cursor-pointer hover:opacity-80 transition-opacity">
            <div className="text-[#629FAD] group-hover:scale-110 transition-transform duration-300">
              <LogoHorizontal iconSize={40} dark={true} />
            </div>
          </NavLink>
          <nav className="hidden items-center gap-6 text-sm font-semibold md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `transition-all duration-200 hover:text-[#629FAD] hover:scale-110 ${isActive ? "text-[#629FAD] scale-110" : "text-[#EDEDCE]/70"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* User Profile Avatar or Auth Buttons */}
          <div className="flex items-center gap-4">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="flex items-center gap-2 hover:opacity-85 transition-all duration-200"
                >
                  {firebaseUser?.photoURL ? (
                    <img
                      src={firebaseUser.photoURL}
                      alt={user.name}
                      className="h-10 w-10 rounded-full border-2 border-accent-teal shadow-lg object-cover"
                    />
                  ) : (
                    <div className="h-10 w-10 rounded-full bg-linear-to-br from-accent-teal to-outline-variant flex items-center justify-center text-white font-bold text-sm border-2 border-accent-teal shadow-lg">
                      {getInitials(user.name)}
                    </div>
                  )}
                  <span className="text-sm text-[#EDEDCE] font-medium hidden sm:inline">{user.name?.split(" ")[0]}</span>
                </button>

                {showDropdown && (
                  <div className="absolute right-0 mt-2 w-48 bg-background-deep/95 backdrop-blur-xl border border-outline-variant/30 rounded-lg py-2 z-50 shadow-2xl">
                    <div className="px-4 py-2 border-b border-outline-variant/30">
                      <p className="text-sm font-semibold text-white">{user.name}</p>
                      <p className="text-xs text-[#EDEDCE]/70">{user.email}</p>
                    </div>
                    <NavLink
                      to="/profile"
                      onClick={() => setShowDropdown(false)}
                      className="block px-4 py-2 text-sm text-[#EDEDCE] hover:bg-accent-teal/10 transition-colors"
                    >
                      Profile
                    </NavLink>
                    <NavLink
                      to="/how-it-works"
                      onClick={() => setShowDropdown(false)}
                      className="block px-4 py-2 text-sm text-[#EDEDCE] hover:bg-accent-teal/10 transition-colors"
                    >
                      How It Works
                    </NavLink>
                    <button
                      onClick={() => {
                        setShowDropdown(false);
                        logout();
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <NavLink
                  to="/login"
                  className="px-4 py-2 text-sm font-semibold text-[#EDEDCE] hover:text-accent-teal transition-colors"
                >
                  Login
                </NavLink>
                <NavLink
                  to="/signup"
                  className="px-4 py-2 text-sm font-semibold bg-linear-to-br from-accent-teal to-outline-variant text-white rounded-lg hover:scale-105 transition-transform shadow-lg"
                >
                  Sign Up
                </NavLink>
              </div>
            )}
          </div>
        </Container>
      </header>

      <main className="flex-grow pt-[64px] pb-[80px] md:pb-0">
        <Outlet />
      </main>

      <footer className="hidden md:block border-t border-outline-variant/30 bg-background-deep">
        <Container className="py-12">
          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 text-center md:text-left">
            {/* Brand */}
            <div className="flex flex-col items-center md:items-start space-y-4">
              <div className="flex items-center gap-2">
                <LogoCompact size={40} />
              </div>
              <p className="text-sm text-[#EDEDCE]/70 leading-relaxed max-w-xs">
                Helping you ace interviews and perfect your resume. One AI conversation at a time. 🚀
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-[#629FAD] uppercase tracking-wider">Quick Links</h3>
              <div className="flex flex-col items-center md:items-start gap-2 text-sm">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className="text-[#EDEDCE]/70 hover:text-[#629FAD] transition-colors duration-200 hover:translate-x-1 inline-block"
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </div>

            {/* Creators */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-[#629FAD] uppercase tracking-wider">Created By</h3>
              <div className="flex flex-col items-center md:items-start gap-4 text-sm">
                <div className="group">
                  <p className="font-semibold text-white mb-1">Smit Prajapati</p>
                  <div className="flex justify-center md:justify-start gap-3">
                    <a
                      href="https://www.linkedin.com/in/smit-prajapati-a375a7284/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#629FAD] hover:text-white transition-colors duration-200"
                    >
                      LinkedIn
                    </a>
                    <a
                      href="https://github.com/smitprajapati0301"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#629FAD] hover:text-white transition-colors duration-200"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
                <div className="group">
                  <p className="font-semibold text-white mb-1">Om Patel</p>
                  <div className="flex justify-center md:justify-start gap-3">
                    <a
                      href="https://www.linkedin.com/in/om-patel-8aa186284/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#629FAD] hover:text-white transition-colors duration-200"
                    >
                      LinkedIn
                    </a>
                    <a
                      href="https://github.com/OMPATEL122006"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#629FAD] hover:text-white transition-colors duration-200"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Legal */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-[#629FAD] uppercase tracking-wider">Support</h3>
              <div className="flex flex-col items-center md:items-start gap-2 text-sm text-[#EDEDCE]/70">
                <button className="text-left hover:text-[#629FAD] transition-colors duration-200 hover:translate-x-1">Privacy Policy</button>
                <button className="text-left hover:text-[#629FAD] transition-colors duration-200 hover:translate-x-1">Terms of Service</button>
                <button className="text-left hover:text-[#629FAD] transition-colors duration-200 hover:translate-x-1">Contact Support</button>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 pt-8 border-t border-outline-variant/30">
            <div className="flex flex-col gap-4 text-sm text-[#EDEDCE]/60 md:flex-row md:items-center md:justify-between text-center md:text-left">
              <p>© 2026 Ready4Hire. Built with 💙 and a lot of ☕. All rights reserved.</p>
              <p className="text-[#629FAD]/80">Making job hunting less painful, one click at a time.</p>
            </div>
          </div>
        </Container>
      </footer>
      {/* Mobile Bottom Bar Navigation */}
      <nav className="fixed bottom-[-2px] left-0 right-0 z-50 h-[82px] pb-[2px] bg-background-deep/85 backdrop-blur-xl border-t border-outline-variant/30 flex justify-around items-center px-4 md:hidden rounded-t-xl shadow-2xl">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-1 transition-all duration-200 ${
              isActive ? "text-accent-teal" : "text-[#EDEDCE]/70"
            }`
          }
        >
          <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
          <span className="text-xs font-semibold">Home</span>
        </NavLink>
        
        <NavLink
          to="/resume"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-1 transition-all duration-200 ${
              isActive ? "text-accent-teal" : "text-[#EDEDCE]/70"
            }`
          }
        >
          <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>description</span>
          <span className="text-xs font-semibold">Resume</span>
        </NavLink>
        
        <NavLink
          to="/interview"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-1 transition-all duration-200 ${
              isActive ? "text-accent-teal" : "text-[#EDEDCE]/70"
            }`
          }
        >
          <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>psychology_alt</span>
          <span className="text-xs font-semibold">Interview</span>
        </NavLink>
        
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-1 transition-all duration-200 ${
              isActive ? "text-accent-teal" : "text-[#EDEDCE]/70"
            }`
          }
        >
          <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>account_circle</span>
          <span className="text-xs font-semibold">Profile</span>
        </NavLink>
      </nav>
    </div>
  );
}
