import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ArrowLeft, 
  MapPin, 
  Clock, 
  DollarSign,
  Calendar,
  User,
  Star,
  MessageSquare
} from "lucide-react";
import prisma from "@/lib/db";

async function getGig(id: string) {
  const gig = await prisma.gig.findUnique({
    where: { id },
    include: {
      poster: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          imageUrl: true,
          rating: true,
          totalReviews: true,
          createdAt: true,
        },
      },
      skill: {
        include: {
          category: true,
        },
      },
      applications: {
        include: {
          applicant: {
            select: {
              firstName: true,
              lastName: true,
              imageUrl: true,
            },
          },
        },
      },
    },
  });
  return gig;
}

export default async function GigDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const gig = await getGig(params.id);

  if (!gig) {
    notFound();
  }

  const priceDisplay = gig.totalPrice 
    ? `$${gig.totalPrice.toFixed(2)}`
    : gig.basePrice 
    ? `$${gig.basePrice.toFixed(2)}`
    : "Quote on arrival";

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Link href="/gigs" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to services
        </Link>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="md:col-span-2 space-y-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Badge variant="secondary">
                    {gig.skill?.category?.icon} {gig.skill?.category?.name}
                  </Badge>
                  <Badge variant="outline">
                    On-Site Service
                  </Badge>
                  <Badge variant={gig.status === "COMPLETED" ? "default" : "secondary"}>
                    {gig.status}
                  </Badge>
                </div>

                <h1 className="text-2xl font-bold mb-4">{gig.title}</h1>

                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    Requested {new Date(gig.requestedAt).toLocaleDateString()}
                  </div>
                  {gig.city && (
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {gig.city}{gig.zipCode ? `, ${gig.zipCode}` : ""}
                    </div>
                  )}
                  <div className="flex items-center gap-1">
                    <DollarSign className="h-4 w-4" />
                    {priceDisplay}
                  </div>
                </div>

                <div className="prose prose-sm max-w-none">
                  <h3 className="text-lg font-semibold mb-2">Description</h3>
                  <p className="whitespace-pre-wrap">{gig.description}</p>
                </div>

                {gig.skill && (
                  <div className="mt-6 pt-6 border-t">
                    <h3 className="text-lg font-semibold mb-2">Required Skill</h3>
                    <Badge variant="outline" className="text-base py-1 px-3">
                      {gig.skill.name}
                    </Badge>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Applications */}
            <Card>
              <CardHeader>
                <CardTitle>Applications ({gig.applications.length})</CardTitle>
              </CardHeader>
              <CardContent>
                {gig.applications.length > 0 ? (
                  <div className="space-y-4">
                    {gig.applications.map((app) => (
                      <div key={app.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarImage src={app.applicant.imageUrl || undefined} />
                            <AvatarFallback>
                              {app.applicant.firstName?.[0]}{app.applicant.lastName?.[0]}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">
                              {app.applicant.firstName} {app.applicant.lastName}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {app.proposedRate ? `$${app.proposedRate}` : "Rate negotiable"}
                            </p>
                          </div>
                        </div>
                        <Badge variant={
                          app.status === "ACCEPTED" ? "success" :
                          app.status === "REJECTED" ? "destructive" :
                          "secondary"
                        }>
                          {app.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-center py-4">
                    No applications yet. Be the first to apply!
                  </p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Apply Card */}
            <Card>
              <CardContent className="p-6">
                <div className="text-center mb-4">
                  <p className="text-2xl font-bold text-green-600">{priceDisplay}</p>
                  <p className="text-sm text-muted-foreground">Service Price</p>
                </div>
                <Button className="w-full mb-3">Apply Now</Button>
                <Button variant="outline" className="w-full">
                  <MessageSquare className="h-4 w-4 mr-2" /> Message Client
                </Button>
              </CardContent>
            </Card>

            {/* Client Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">About the Client</CardTitle>
              </CardHeader>
              <CardContent>
                {gig.poster ? (
                  <>
                    <div className="flex items-center gap-3 mb-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={gig.poster.imageUrl || undefined} />
                        <AvatarFallback>
                          {gig.poster.firstName?.[0]}{gig.poster.lastName?.[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">
                          {gig.poster.firstName} {gig.poster.lastName}
                        </p>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                          {gig.poster.rating && gig.poster.rating > 0 ? gig.poster.rating.toFixed(1) : "New"}
                          {gig.poster.totalReviews && gig.poster.totalReviews > 0 && ` (${gig.poster.totalReviews} reviews)`}
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        Member since {new Date(gig.poster.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-4">
                    <p className="text-muted-foreground">Guest Booking</p>
                    {gig.guestName && <p className="font-medium">{gig.guestName}</p>}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
