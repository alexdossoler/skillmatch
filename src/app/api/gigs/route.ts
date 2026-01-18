import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import prisma from "@/lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const type = searchParams.get("type");
    const search = searchParams.get("search");

    const gigs = await prisma.gig.findMany({
      where: {
        status: "OPEN",
        ...(category && {
          skill: {
            category: {
              slug: category,
            },
          },
        }),
        ...(type && {
          type: type as any,
        }),
        ...(search && {
          OR: [
            { title: { contains: search, mode: "insensitive" } },
            { description: { contains: search, mode: "insensitive" } },
          ],
        }),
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
        _count: {
          select: { applications: true },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 50,
    });

    return NextResponse.json(gigs);
  } catch (error) {
    console.error("Error fetching gigs:", error);
    return NextResponse.json({ error: "Failed to fetch gigs" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Get or create user
    let user = await prisma.user.findUnique({
      where: { clerkId: userId },
    });

    if (!user) {
      // Create user with minimal info - they can complete profile later
      user = await prisma.user.create({
        data: {
          clerkId: userId,
          email: `${userId}@placeholder.com`, // Will be updated from Clerk webhook
        },
      });
    }

    const body = await request.json();
    const { title, description, skillId, type, budgetMin, budgetMax, isHourly, location } = body;

    // For now, we'll create a default skill if none provided
    let skill = await prisma.skill.findFirst();
    
    if (!skill) {
      // Create a default category and skill
      const category = await prisma.skillCategory.create({
        data: {
          name: "General",
          slug: "general",
          icon: "📋",
        },
      });
      skill = await prisma.skill.create({
        data: {
          name: "General Help",
          slug: "general-help",
          categoryId: category.id,
        },
      });
    }

    const gig = await prisma.gig.create({
      data: {
        title,
        description,
        posterId: user.id,
        skillId: skill.id,
        type: type || "REMOTE",
        budgetMin: budgetMin || null,
        budgetMax: budgetMax || null,
        isHourly: isHourly || false,
        location: location || null,
        status: "OPEN",
      },
      include: {
        poster: {
          select: {
            firstName: true,
            lastName: true,
          },
        },
        skill: true,
      },
    });

    return NextResponse.json(gig, { status: 201 });
  } catch (error) {
    console.error("Error creating gig:", error);
    return NextResponse.json({ error: "Failed to create gig" }, { status: 500 });
  }
}
