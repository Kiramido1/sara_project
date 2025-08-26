import { Button } from "@/components/ui/button";
import { Facebook, Instagram } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";

interface SocialLoginButtonsProps {
  onFacebookLogin: () => void;
  onInstagramLogin: () => void;
  isLoading?: boolean;
  className?: string;
}

export function SocialLoginButtons({ 
  onFacebookLogin, 
  onInstagramLogin, 
  isLoading = false,
  className = "" 
}: SocialLoginButtonsProps) {
  const { language } = useLanguage();

  const handleFacebookClick = async () => {
    try {
      if (window.FB) {
        window.FB.login((response: any) => {
          if (response.authResponse) {
            const { accessToken, userID } = response.authResponse;
            console.log('Facebook login successful:', { accessToken, userID });
            
            // Send to backend API
            fetch('/auth/facebook', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ accessToken, userID }),
              credentials: 'include'
            })
            .then(res => res.json())
            .then(data => {
              if (data.success) {
                console.log('Backend login successful:', data);
                onFacebookLogin();
              } else {
                console.error('Backend login failed:', data);
              }
            })
            .catch(err => {
              console.error('Backend API error:', err);
            });
          } else {
            console.log('Facebook login cancelled or failed');
          }
        }, { scope: 'public_profile,email,pages_show_list,pages_read_engagement' });
      } else {
        console.error('Facebook SDK not loaded');
        alert('Facebook SDK not loaded. Please refresh the page.');
      }
    } catch (error) {
      console.error('Facebook login error:', error);
    }
  };

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-gray-300 dark:border-gray-600" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">
            {language === "ar" ? "أو" : "Or"}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Button
          type="button"
          onClick={handleFacebookClick}
          disabled={isLoading}
          className="glass-card border-0 bg-[#1877f2]/20 hover:bg-[#1877f2]/30 text-[#1877f2] dark:bg-[#1877f2]/50 dark:hover:bg-[#1877f2]/70 dark:text-white backdrop-blur-md shadow border border-[#1877f2]/30 dark:border-[#1877f2]/30 transition-all disabled:opacity-50"
        >
          <Facebook className="w-4 h-4 mr-2" />
          {language === "ar" ? "فيسبوك" : "Facebook"}
        </Button>

        <Button
          type="button"
          onClick={onInstagramLogin}
          disabled={isLoading}
          className="glass-card border-0 bg-gradient-to-r from-pink-500/20 via-red-500/20 to-yellow-500/20 hover:from-pink-500/30 hover:via-red-500/30 hover:to-yellow-500/30 text-pink-600 dark:from-pink-500/50 dark:via-red-500/50 dark:to-yellow-500/50 dark:hover:from-pink-500/70 dark:hover:via-red-500/70 dark:hover:to-yellow-500/70 dark:text-white backdrop-blur-md shadow border border-pink-300/30 dark:border-pink-900/30 transition-all disabled:opacity-50"
        >
          <Instagram className="w-4 h-4 mr-2" />
          {language === "ar" ? "إنستغرام" : "Instagram"}
        </Button>
      </div>
    </div>
  );
} 