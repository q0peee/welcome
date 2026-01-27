import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { user, isLoading, isAuthenticated, logout } = useAuth();

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center">
      <h1 className="text-6xl font-bold text-black mb-12" data-testid="text-logo">
        LOGO
      </h1>
      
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
