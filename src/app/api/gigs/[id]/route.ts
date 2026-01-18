import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import prisma from "@/lib/db";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const gig = await prisma.gig.findUnique({
      where: { id: params.id },
      include: {
        poster: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            imageUrl: true,
            rating: true,
            totalReviews: true,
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
                rating: true,
              },
            },
          },
        },
      },
    });

    if (!gig) {
      return NextResponse.json({ error: "Gig not found" }, { status: 404 });
    }

    // Increment view count
    await prisma.gig.update({
      where: { id: params.id },
      data: { views: { increment: 1 } },
    });

    return NextResponse.json(gig);
  } catch (error) {
    console.error("Error fetching gig:", error);
    return NextResponse.json({ error: "Failed to fetch gig" }, { status: 500 });
  }
}

export async function PATCH(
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

    if (gig.posterId !== user.id) {
      return NextResponse.json({ error: "Not authorized to edit this gig" }, { status: 403 });
    }

    const body = await request.json();
    const { title, description, status, budgetMin, budgetMax } = body;

    const updatedGig = await prisma.gig.update({
      where: { id: params.id },
      data: {
        ...(title && { title }),
        ...(description && { description }),
        ...(status && { status }),
        ...(budgetMin !== undefined && { budgetMin }),
        ...(budgetMax !== undefined && { budgetMax }),
      },
    });

    return NextResponse.json(updatedGig);
  } catch (error) {
    console.error("Error updating gig:", error);
    return NextResponse.json({ error: "Failed to update gig" }, { status: 500 });
  }
}

export async function DELETE(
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

    if (gig.posterId !== user.id) {
      return NextResponse.json({ error: "Not authorized to delete this gig" }, { status: 403 });
    }

    await prisma.gig.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting gig:", error);
    return NextResponse.json({ error: "Failed to delete gig" }, { status: 500 });
  }
}
