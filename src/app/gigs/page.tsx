import { Suspense } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  MapPin, 
  Clock, 
  Filter,
  ArrowLeft
} from "lucide-react";
import prisma from "@/lib/db";

async function getGigs() {
  const gigs = await prisma.gig.findMany({
    where: {
      status: "OPEN",
    },
    include: {
      poster: {
        select: {
          firstName: true,
          lastName: true,
          imageUrl: true,
          rating: true,
        },
      },
      skill: {
        include: {
          category: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
    take: 20,
  });
  return gigs;
}

async function getCategories() {
  const categories = await prisma.skillCategory.findMany({
    include: {
      _count: {
        select: { skills: true },
      },
    },
  });
  return categories;
}

function GigCard({ gig }: { gig: any }) {
  const budgetDisplay = gig.budgetMin && gig.budgetMax
    ? `$${gig.budgetMin} - $${gig.budgetMax}`
    : gig.budgetMin
    ? `From $${gig.budgetMin}`
    : gig.budgetMax
    ? `Up to $${gig.budgetMax}`
    : "Negotiable";

  return (
    <Link href={`/gigs/${gig.id}`}>
      <div className="bg-card p-6 rounded-lg border hover:border-primary hover:shadow-md transition-all">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
          <Clock className="h-4 w-4" />
          {new Date(gig.createdAt).toLocaleDateString()}
        </div>
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{gig.title}</h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {gig.description}
        </p>
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <MapPin className="h-4 w-4" />
          {gig.location || gig.type}
        </div>
        <div className="flex justify-between items-center">
          <Badge variant="secondary">
            {gig.skill?.name || "General"}
          </Badge>
          <span className="font-semibold text-green-600">{budgetDisplay}</span>
        </div>
      </div>
    </Link>
  );
}

export default async function GigsPage() {
  const [gigs, categories] = await Promise.all([
    getGigs(),
    getCategories(),
  ]);

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <div className="bg-background border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to home
          </Link>
          <h1 className="text-3xl font-bold mb-2">Browse Gigs</h1>
          <p className="text-muted-foreground">Find opportunities that match your skills</p>
          
          {/* Search Bar */}
          <div className="mt-6 flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search gigs..." 
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" /> Filters
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <div className="hidden md:block w-64 flex-shrink-0">
            <div className="bg-card rounded-lg border p-4">
              <h3 className="font-semibold mb-4">Categories</h3>
              <ul className="space-y-2">
                <li>
                  <Link 
                    href="/gigs" 
                    className="text-sm text-primary font-medium"
                  >
                    All Categories
                  </Link>
                </li>
                {categories.map((category) => (
                  <li key={category.id}>
                    <Link 
                      href={`/gigs?category=${category.slug}`}
                      className="text-sm text-muted-foreground hover:text-foreground flex justify-between"
                    >
                      <span>{category.icon} {category.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-card rounded-lg border p-4 mt-4">
              <h3 className="font-semibold mb-4">Gig Type</h3>
              <ul className="space-y-2">
                <li>
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" className="rounded" />
                    Remote
                  </label>
                </li>
                <li>
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" className="rounded" />
                    Local
                  </label>
                </li>
                <li>
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" className="rounded" />
                    Hybrid
                  </label>
                </li>
              </ul>
            </div>

            <div className="bg-card rounded-lg border p-4 mt-4">
              <h3 className="font-semibold mb-4">Budget</h3>
              <ul className="space-y-2">
                <li>
                  <label className="flex items-center gap-2 text-sm">
                    <input type="radio" name="budget" className="rounded" />
                    Any budget
                  </label>
                </li>
                <li>
                  <label className="flex items-center gap-2 text-sm">
                    <input type="radio" name="budget" className="rounded" />
                    Under $50
                  </label>
                </li>
                <li>
                  <label className="flex items-center gap-2 text-sm">
                    <input type="radio" name="budget" className="rounded" />
                    $50 - $100
                  </label>
                </li>
                <li>
                  <label className="flex items-center gap-2 text-sm">
                    <input type="radio" name="budget" className="rounded" />
                    $100 - $500
                  </label>
                </li>
                <li>
                  <label className="flex items-center gap-2 text-sm">
                    <input type="radio" name="budget" className="rounded" />
                    $500+
                  </label>
                </li>
              </ul>
            </div>
          </div>

          {/* Gig Grid */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-6">
              <p className="text-muted-foreground">
                {gigs.length} gigs found
              </p>
              <select className="text-sm border rounded-md px-3 py-2">
                <option>Most Recent</option>
                <option>Highest Budget</option>
                <option>Lowest Budget</option>
              </select>
            </div>

            {gigs.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-6">
                {gigs.map((gig) => (
                  <GigCard key={gig.id} gig={gig} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-card rounded-lg border">
                <Search className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                <h3 className="text-lg font-semibold mb-2">No gigs found</h3>
                <p className="text-muted-foreground mb-4">
                  Be the first to post a gig!
                </p>
                <Link href="/gigs/new">
                  <Button>Post a Gig</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
