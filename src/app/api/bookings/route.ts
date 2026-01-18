import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

// POST /api/bookings - Create a new booking
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const {
      skillSlug,
      formData,
      address,
      unit,
      phone,
      accessInstructions,
    } = body;

    // Find the skill by slug
    const skill = await prisma.skill.findUnique({
      where: { slug: skillSlug },
      include: { category: true },
    });

    if (!skill) {
      return NextResponse.json(
        { error: "Service not found" },
        { status: 404 }
      );
    }

    // Generate a booking ID
    const bookingId = `SKM-${Date.now().toString(36).toUpperCase()}`;

    // Create the gig/booking
    const gig = await prisma.gig.create({
      data: {
        title: skill.name,
        description: JSON.stringify(formData),
        skillId: skill.id,
        status: "OPEN", // pending assignment
        basePrice: skill.basePrice || 79,
        totalPrice: skill.basePrice || 79,
        address: address,
        guestPhone: phone || null,
        city: "Austin", // Default for MVP
        zipCode: "78701", // Default for MVP
        zone: "central", // Default zone for MVP
        scopeChecklist: JSON.stringify(formData),
        requestedAt: new Date(),
      },
    });

    return NextResponse.json({
      success: true,
      bookingId,
      gigId: gig.id,
      service: skill.name,
      category: skill.category.name,
      price: skill.basePrice,
      estimatedDuration: skill.duration,
      address,
      message: "Booking created! Finding a pro...",
    });
  } catch (error) {
    console.error("Booking error:", error);
    return NextResponse.json(
      { error: "Failed to create booking" },
      { status: 500 }
    );
  }
}

// GET /api/bookings - List bookings (for dashboard)
export async function GET(request: NextRequest) {
  try {
    const gigs = await prisma.gig.findMany({
      orderBy: { createdAt: "desc" },
      take: 50,
      include: {
        skill: {
          include: { category: true },
        },
      },
    });

    return NextResponse.json({
      bookings: gigs.map(gig => ({
        id: gig.id,
        title: gig.title,
        description: gig.description,
        status: gig.status,
        address: gig.address,
        city: gig.city,
        totalPrice: gig.totalPrice,
        beforePhotos: gig.beforePhotos,
        afterPhotos: gig.afterPhotos,
        createdAt: gig.createdAt,
        skill: gig.skill,
      })),
    });
  } catch (error) {
    console.error("Error fetching bookings:", error);
    return NextResponse.json(
      { error: "Failed to fetch bookings" },
      { status: 500 }
    );
  }
}
