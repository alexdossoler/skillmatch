import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { UserButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { 
  LayoutDashboard, 
  Briefcase, 
  User, 
  MessageSquare, 
  Settings,
  Plus,
  Search
} from "lucide-react";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  return (
    <div className="min-h-screen">
      {/* Top Navigation */}
      <nav className="bg-background border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-8">
              <Link href="/dashboard">
                <span className="text-2xl font-bold text-primary">SkillMatch</span>
              </Link>
              <div className="hidden md:flex items-center gap-6">
                <Link 
                  href="/dashboard" 
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Link>
                <Link 
                  href="/gigs" 
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
                >
                  <Search className="h-4 w-4" />
                  Browse Gigs
                </Link>
                <Link 
                  href="/my-gigs" 
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
                >
                  <Briefcase className="h-4 w-4" />
                  My Gigs
                </Link>
                <Link 
                  href="/messages" 
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
                >
                  <MessageSquare className="h-4 w-4" />
                  Messages
                </Link>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/gigs/new">
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" /> Post Gig
                </Button>
              </Link>
              <UserButton afterSignOutUrl="/" />
            </div>
          </div>
        </div>
      </nav>

      {children}
    </div>
  );
}
