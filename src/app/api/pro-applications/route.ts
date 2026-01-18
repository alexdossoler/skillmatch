import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

// POST /api/pro-applications - Submit a new pro application
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const { name, email, phone, zipCode, skills, experience } = body;

    // Validate required fields
    if (!name || !email || !phone || !zipCode || !skills) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Check if email already applied
    const existing = await prisma.proApplication.findFirst({
      where: { email },
    });

    if (existing) {
      return NextResponse.json(
        { error: "An application with this email already exists" },
        { status: 409 }
      );
    }

    // Create the application
    const application = await prisma.proApplication.create({
      data: {
        name,
        email,
        phone,
        zipCode,
        skills,
        experience: experience || null,
        status: "pending",
      },
    });

    return NextResponse.json({
      success: true,
      applicationId: application.id,
      message: "Application submitted successfully!",
    });
  } catch (error) {
    console.error("Pro application error:", error);
    return NextResponse.json(
      { error: "Failed to submit application" },
      { status: 500 }
    );
  }
}

// GET /api/pro-applications - List applications (admin)
export async function GET(request: NextRequest) {
  try {
    const applications = await prisma.proApplication.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ applications });
  } catch (error) {
    console.error("Error fetching applications:", error);
    return NextResponse.json(
      { error: "Failed to fetch applications" },
      { status: 500 }
    );
  }
}
