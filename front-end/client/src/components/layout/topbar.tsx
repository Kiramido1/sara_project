import { Search, Bell, Moon, Sun, LogOut, User, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTheme } from "@/hooks/use-theme";
import { useLanguage } from "@/hooks/use-language";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { LanguageToggle } from "@/components/ui/language-toggle";
import { SocialNotification } from "@/components/ui/social-notification";

interface TopBarProps {
  onLogout?: () => void;
}

export function TopBar({ onLogout }: TopBarProps) {
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();

  const toggleTheme = () => {
    if (theme === "dark") setTheme("purewhite");
    else if (theme === "purewhite") setTheme("modern");
    else if (theme === "modern") setTheme("dark");
    else setTheme("dark");
  };

  return (
    <div className="relative w-full">
      {/* Social Notification */}
      <SocialNotification />
      
      {/* Actions Only - absolutely positioned top right */}
      <div className="absolute top-0 right-0 z-20">
        <div className="glass-card rounded-2xl px-4 py-2 flex items-center space-x-4 animate-fade-in mt-4 mr-4 shadow-lg">
          <LanguageToggle />
          <Button 
            variant="ghost" 
            size="icon"
            onClick={toggleTheme}
            className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl transition-all duration-300 border border-white/20 dark:bg-gray-800/20 dark:border-gray-700/20 hover:bg-white/60 hover:backdrop-blur-lg hover:shadow-[0_0_16px_4px_rgba(255,255,255,0.18)] dark:hover:bg-blue-400/20 dark:hover:shadow-[0_0_18px_6px_rgba(96,165,250,0.18)] dark:hover:border-blue-400/30"
          >
            {/* Modern: Flower SVG */}
            {theme === "modern" && (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                <defs>
                  <radialGradient id="flowerGradient" cx="50%" cy="50%" r="70%">
                    <stop offset="0%" stopColor="#e0aaff" />
                    <stop offset="100%" stopColor="#a21caf" />
                  </radialGradient>
                </defs>
                <g>
                  <circle cx="12" cy="12" r="3.2" fill="url(#flowerGradient)" />
                  <ellipse cx="12" cy="5.2" rx="2.2" ry="3.2" fill="url(#flowerGradient)" opacity="0.7" />
                  <ellipse cx="12" cy="18.8" rx="2.2" ry="3.2" fill="url(#flowerGradient)" opacity="0.7" />
                  <ellipse cx="5.2" cy="12" rx="3.2" ry="2.2" fill="url(#flowerGradient)" opacity="0.7" />
                  <ellipse cx="18.8" cy="12" rx="3.2" ry="2.2" fill="url(#flowerGradient)" opacity="0.7" />
                  <ellipse cx="7.8" cy="7.8" rx="2.2" ry="1.2" fill="url(#flowerGradient)" opacity="0.5" />
                  <ellipse cx="16.2" cy="7.8" rx="2.2" ry="1.2" fill="url(#flowerGradient)" opacity="0.5" />
                  <ellipse cx="7.8" cy="16.2" rx="2.2" ry="1.2" fill="url(#flowerGradient)" opacity="0.5" />
                  <ellipse cx="16.2" cy="16.2" rx="2.2" ry="1.2" fill="url(#flowerGradient)" opacity="0.5" />
                </g>
              </svg>
            )}
            {theme === "dark" && <Moon className="h-4 w-4 text-foreground dark:text-gray-200" />}
            {theme === "purewhite" && <Sun className="h-4 w-4 text-[#111]" />}
          </Button>
          <div className="flex items-center space-x-3">
            <Button 
              variant="ghost" 
              size="icon"
              className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl transition-all duration-300 border border-white/20 dark:bg-gray-800/20 dark:border-gray-700/20 hover:bg-white/60 hover:backdrop-blur-lg hover:shadow-[0_0_16px_4px_rgba(255,255,255,0.18)] dark:hover:bg-blue-400/20 dark:hover:shadow-[0_0_18px_6px_rgba(96,165,250,0.18)] dark:hover:border-blue-400/30"
            >
              <User className="h-4 w-4 text-foreground dark:text-gray-200" />
            </Button>
          </div>
          <Button 
            variant="ghost" 
            size="icon"
            onClick={onLogout}
            className="w-10 h-10 bg-red-500/20 backdrop-blur-sm rounded-xl transition-all duration-300 border border-red-500/20 dark:bg-red-500/20 dark:border-red-500/20 hover:bg-white/60 hover:backdrop-blur-lg hover:shadow-[0_0_16px_4px_rgba(255,255,255,0.18)] dark:hover:bg-blue-400/20 dark:hover:shadow-[0_0_18px_6px_rgba(96,165,250,0.18)] dark:hover:border-blue-400/30"
            title="Logout"
          >
            <LogOut className="h-4 w-4 text-red-600 dark:text-red-400" />
          </Button>
        </div>
      </div>
      {/* Search Bar Only */}
      <div className="mb-2 mt-4 ml-4">
        <div className="glass-card p-2 rounded-xl flex items-center w-fit shadow-lg bg-white/20 backdrop-blur-sm border border-white/20 dark:bg-gray-800/20 dark:border-gray-700/20 hover:bg-white/30 hover:backdrop-blur-lg hover:shadow-[0_0_16px_4px_rgba(255,255,255,0.18)] dark:hover:bg-blue-400/20 dark:hover:shadow-[0_0_18px_6px_rgba(96,165,250,0.18)] dark:hover:border-blue-400/30 transition-all duration-300">
          <div className="relative">
            <Input 
              placeholder="Search..." 
              className="w-96 bg-transparent border-none outline-none shadow-none pl-10 pr-4 py-3 text-foreground placeholder-muted-foreground focus:bg-transparent focus:border-none focus:outline-none transition-all duration-300 dark:bg-transparent dark:text-gray-200 dark:placeholder-gray-400" 
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-foreground dark:text-gray-200" />
          </div>
        </div>
      </div>
    </div>
  );
}
