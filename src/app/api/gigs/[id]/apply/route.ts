import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import prisma from "@/lib/db";

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { clerkId: userId },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const gig = await prisma.gig.findUnique({
      where: { id: params.id },
    });

    if (!gig) {
      return NextResponse.json({ error: "Gig not found" }, { status: 404 });
    }

    if (gig.status !== "OPEN") {
      return NextResponse.json({ error: "Gig is not accepting applications" }, { status: 400 });
    }

    if (gig.posterId === user.id) {
      return NextResponse.json({ error: "Cannot apply to your own gig" }, { status: 400 });
    }

    // Check if already applied
    const existingApplication = await prisma.application.findUnique({
      where: {
        gigId_applicantId: {
          gigId: params.id,
          applicantId: user.id,
        },
      },
    });

    if (existingApplication) {
      return NextResponse.json({ error: "Already applied to this gig" }, { status: 400 });
    }

    const body = await request.json();
    const { coverLetter, proposedRate } = body;

    const application = await prisma.application.create({
      data: {
        gigId: params.id,
        applicantId: user.id,
        coverLetter,
        proposedRate,
        status: "PENDING",
      },
      include: {
        applicant: {
          select: {
            firstName: true,
            lastName: true,
            imageUrl: true,
          },
        },
      },
    });

    return NextResponse.json(application, { status: 201 });
  } catch (error) {
    console.error("Error creating application:", error);
    return NextResponse.json({ error: "Failed to apply" }, { status: 500 });
  }
}

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const applications = await prisma.application.findMany({
      where: { gigId: params.id },
      include: {
        applicant: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            imageUrl: true,
            rating: true,
            totalReviews: true,
            bio: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(applications);
  } catch (error) {
    console.error("Error fetching applications:", error);
    return NextResponse.json({ error: "Failed to fetch applications" }, { status: 500 });
  }
}
