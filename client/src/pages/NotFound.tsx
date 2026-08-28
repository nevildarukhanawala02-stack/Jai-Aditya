import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-muted/30 to-background">
      <div className="container text-center">
        <h1 className="text-9xl font-bold text-gradient mb-4">404</h1>
        <h2 className="text-4xl font-bold mb-4">Off Track</h2>
        <p className="text-xl text-muted-foreground mb-8 max-w-md mx-auto">
          Looks like you've taken a wrong turn. Let's get you back on the racing line.
        </p>
        <Link href="/">
          <Button size="lg" className="text-lg px-8">
            <Home className="mr-2 h-5 w-5" />
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
