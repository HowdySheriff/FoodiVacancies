import { Calendar, Home, MessageSquare, LayoutDashboard, ExternalLink, Users, ShieldCheck } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import logoPath from "@assets/Screenshot_20250930_204257_Google_1759261419300.jpg";

const navItems = [
  { path: "/", label: "Dashboard", icon: LayoutDashboard },
  { path: "/schedule", label: "Available Collections", icon: Calendar },
  { path: "/appointments", label: "Appointments", icon: Home },
  { path: "/food-safety", label: "Food Safety", icon: ShieldCheck },
  { path: "/report", label: "Report Issue", icon: MessageSquare },
];

export function DesktopSidebar() {
  const [location] = useLocation();

  return (
    <aside className="hidden md:flex md:flex-col w-64 bg-sidebar border-r" data-testid="sidebar-desktop">
      <div className="p-6">
        <img 
          src={logoPath} 
          alt="FareShare - fighting hunger, tackling food waste" 
          className="h-12 mb-2"
          data-testid="img-sidebar-logo"
        />
        <p className="text-sm text-muted-foreground">Surplus Food Collections</p>
      </div>
      
      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.path;
          
          return (
            <Link key={item.path} href={item.path}>
              <Button
                variant={isActive ? "secondary" : "ghost"}
                className="w-full justify-start"
                data-testid={`link-sidebar-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <Icon className="mr-3 h-5 w-5" />
                {item.label}
              </Button>
            </Link>
          );
        })}
      </nav>

      <div className="px-4 pb-4 space-y-2">
        <Separator />
        <Button
          variant="ghost"
          className="w-full justify-start"
          asChild
          data-testid="link-sidebar-volunteers"
        >
          <a href="https://www.doit.life/fareshare" target="_blank" rel="noopener noreferrer">
            <Users className="mr-3 h-5 w-5" />
            Find Volunteers
          </a>
        </Button>
        <Button
          variant="ghost"
          className="w-full justify-start"
          asChild
          data-testid="link-sidebar-foodiverse"
        >
          <a href="https://qa.foodiverse.net" target="_blank" rel="noopener noreferrer">
            <ExternalLink className="mr-3 h-5 w-5" />
            Open Foodiverse
          </a>
        </Button>
      </div>
    </aside>
  );
}
