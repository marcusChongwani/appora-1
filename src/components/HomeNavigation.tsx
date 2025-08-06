import { Home, Search, Calendar, User } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

export const HomeNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Show on home, appointments, and profile pages
  const allowedPaths = ["/", "/appointments", "/profile"];
  if (!allowedPaths.includes(location.pathname)) {
    return null;
  }

  const navItems = [
    { icon: Home, path: "/", label: "Home" },
    { icon: Calendar, path: "/appointments", label: "Appointments" },
    { icon: User, path: "/profile", label: "Profile" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border z-50">
      <div className="flex items-center justify-around py-2">
        {navItems.map(({ icon: Icon, path, label }) => {
          const isActive = location.pathname === path;
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={`flex flex-col items-center py-2 px-4 rounded-lg transition-colors ${
                isActive 
                  ? "text-foreground" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="w-6 h-6" />
              <span className="text-xs mt-1">{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};