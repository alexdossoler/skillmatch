import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

// POST /api/upload - Upload photos
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const files = formData.getAll("photos") as File[];
    const gigId = formData.get("gigId") as string | null;
    const sessionId = formData.get("sessionId") as string | null;

    if (!files || files.length === 0) {
      return NextResponse.json(
        { error: "No files provided" },
        { status: 400 }
      );
    }

    // Create uploads directory if it doesn't exist
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadDir, { recursive: true });

    const uploadedUrls: string[] = [];

    for (const file of files) {
      if (file.size > 5 * 1024 * 1024) {
        continue; // Skip files > 5MB
      }

      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      // Generate unique filename
      const ext = file.name.split(".").pop() || "jpg";
      const filename = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}.${ext}`;
      const filepath = path.join(uploadDir, filename);

      await writeFile(filepath, buffer);
      uploadedUrls.push(`/api/uploads/${filename}`);
    }

    // If gigId provided, update the gig with photos
    if (gigId && uploadedUrls.length > 0) {
      const gig = await prisma.gig.findUnique({
        where: { id: gigId },
      });

      if (gig) {
        const existingPhotos = gig.beforePhotos ? JSON.parse(gig.beforePhotos) : [];
        await prisma.gig.update({
          where: { id: gigId },
          data: {
            beforePhotos: JSON.stringify([...existingPhotos, ...uploadedUrls]),
          },
        });
      }
    }

    // If sessionId provided, store photos in support chat
    if (sessionId && uploadedUrls.length > 0) {
      const chat = await prisma.supportChat.findUnique({
        where: { sessionId },
      });

      if (chat) {
        // Add photo message
        await prisma.supportMessage.create({
          data: {
            chatId: chat.id,
            role: "user",
            content: `[Photos uploaded: ${uploadedUrls.length}]`,
            agentName: null,
          },
        });
      }
    }

    return NextResponse.json({
      success: true,
      urls: uploadedUrls,
      count: uploadedUrls.length,
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Failed to upload photos" },
      { status: 500 }
    );
  }
}
