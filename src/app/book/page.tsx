import { Suspense } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft,
  Clock,
  MapPin,
  Wrench,
  Monitor,
  Car,
  CheckCircle,
  ChevronRight
} from "lucide-react";
import prisma from "@/lib/db";

async function getServicesByLane(lane?: string) {
  const where = lane ? {
    category: {
      slug: lane
    }
  } : {};

  const skills = await prisma.skill.findMany({
    where,
    include: {
      category: true,
    },
    orderBy: [
      { category: { name: 'asc' } },
      { basePrice: 'asc' },
    ],
  });
  return skills;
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

const laneIcons: Record<string, any> = {
  handyman: Wrench,
  "tech-support": Monitor,
  "mobile-mechanic": Car,
};

const laneColors: Record<string, string> = {
  handyman: "bg-orange-100 text-orange-700",
  "tech-support": "bg-blue-100 text-blue-700",
  "mobile-mechanic": "bg-green-100 text-green-700",
};

function ServiceCard({ skill }: { skill: any }) {
  const Icon = laneIcons[skill.category?.slug] || Wrench;
  const colorClass = laneColors[skill.category?.slug] || "bg-gray-100 text-gray-700";

  return (
    <Link href={`/book/${skill.slug}`}>
      <div className="bg-card border rounded-xl p-6 hover:border-primary hover:shadow-md transition-all group">
        <div className="flex items-start justify-between mb-4">
          <div className={`p-2 rounded-lg ${colorClass}`}>
            <Icon className="h-5 w-5" />
          </div>
          <Badge variant="outline" className="text-xs">
            {skill.category?.name}
          </Badge>
        </div>
        
        <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
          {skill.name}
        </h3>
        
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            ~{skill.duration} min
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t">
          <div>
            <span className="text-2xl font-bold text-green-600">
              ${skill.basePrice}
            </span>
            <span className="text-sm text-muted-foreground ml-1">starting</span>
          </div>
          <Button size="sm" variant="ghost" className="group-hover:bg-primary group-hover:text-primary-foreground">
            Book <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      </div>
    </Link>
  );
}

export default async function BookPage({
  searchParams,
}: {
  searchParams: { lane?: string; search?: string };
}) {
  const [skills, categories] = await Promise.all([
    getServicesByLane(searchParams.lane),
    getCategories(),
  ]);

  // Group skills by category
  const skillsByCategory = skills.reduce((acc, skill) => {
    const catName = skill.category?.name || "Other";
    if (!acc[catName]) {
      acc[catName] = { category: skill.category, skills: [] };
    }
    acc[catName].skills.push(skill);
    return acc;
  }, {} as Record<string, { category: any; skills: any[] }>);

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <div className="bg-background border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to home
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">Book a Service</h1>
              <p className="text-muted-foreground">
                Choose a service below. Pro arrives within 2 hours.
              </p>
            </div>
            
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Enter your address" 
                className="w-64"
              />
            </div>
          </div>

          {/* Lane Tabs */}
          <div className="flex gap-2 mt-6 overflow-x-auto pb-2">
            <Link href="/book">
              <Button 
                variant={!searchParams.lane ? "default" : "outline"} 
                size="sm"
              >
                All Services
              </Button>
            </Link>
            {categories.map((cat) => {
              const Icon = laneIcons[cat.slug] || Wrench;
              return (
                <Link key={cat.id} href={`/book?lane=${cat.slug}`}>
                  <Button 
                    variant={searchParams.lane === cat.slug ? "default" : "outline"} 
                    size="sm"
                    className="whitespace-nowrap"
                  >
                    <Icon className="h-4 w-4 mr-2" />
                    {cat.name}
                  </Button>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Services */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {searchParams.lane ? (
          // Single lane view
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill) => (
              <ServiceCard key={skill.id} skill={skill} />
            ))}
          </div>
        ) : (
          // All lanes view - grouped
          <div className="space-y-12">
            {Object.entries(skillsByCategory).map(([catName, { category, skills }]) => {
              const Icon = laneIcons[category?.slug] || Wrench;
              return (
                <div key={catName}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-2 rounded-lg ${laneColors[category?.slug] || "bg-gray-100"}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">{catName}</h2>
                      <p className="text-sm text-muted-foreground">
                        {skills.length} services available
                      </p>
                    </div>
                    <Link href={`/book?lane=${category?.slug}`} className="ml-auto">
                      <Button variant="ghost" size="sm">
                        View all <ChevronRight className="h-4 w-4 ml-1" />
                      </Button>
                    </Link>
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skills.slice(0, 6).map((skill) => (
                      <ServiceCard key={skill.id} skill={skill} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {skills.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No services found.</p>
          </div>
        )}
      </div>

      {/* 2-Hour Promise Banner */}
      <div className="bg-primary/5 border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Clock className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-bold">2-Hour Arrival Guarantee</h3>
                <p className="text-sm text-muted-foreground">
                  Book now and a verified pro arrives within 2 hours, or get $20 credit.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                Background checked
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                Upfront pricing
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                Scope locked
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
