import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { user, isLoading, isAuthenticated, logout } = useAuth();

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center">
      <pre className="text-black font-mono text-xs sm:text-sm md:text-base mb-12 leading-tight" data-testid="text-logo">{`
     .d8888b.                    
    d88P  Y88b                   
    888    888                   
.d88888 888    888 88888b.   .d88b.  
d88" 888 888    888 888 "88b d8P  Y8b 
888  888 888    888 888  888 88888888 
Y88b 888 Y88b  d88P 888 d88P Y8b.     
 "Y88888  "Y8888P"  88888P"   "Y8888  
     888            888               
     888            888               
     888            888               
`}</pre>
      
      {isLoading ? (
        <div className="text-muted-foreground">Loading...</div>
      ) : isAuthenticated ? (
        <div className="flex flex-col items-center gap-4">
          <p className="text-lg text-black" data-testid="text-welcome">
            Witaj, {user?.firstName || user?.email || "Użytkowniku"}!
          </p>
          <Button
            onClick={() => logout()}
            variant="outline"
            data-testid="button-logout"
          >
            Wyloguj
          </Button>
        </div>
      ) : (
        <a href="/api/login">
          <Button size="lg" data-testid="button-login">
            Login
          </Button>
        </a>
      )}
    </div>
  );
}
