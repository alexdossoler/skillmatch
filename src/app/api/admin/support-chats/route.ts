import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

// GET /api/admin/support-chats - Get all support chats
export async function GET(request: NextRequest) {
  const status = request.nextUrl.searchParams.get("status");

  const whereClause: any = {};
  if (status) {
    whereClause.status = status;
  }

  const chats = await prisma.supportChat.findMany({
    where: whereClause,
    include: {
      messages: {
        orderBy: { createdAt: "asc" },
      },
      gig: {
        include: {
          skill: true,
        },
      },
    },
    orderBy: { updatedAt: "desc" },
  });

  return NextResponse.json({
    chats: chats.map((chat) => ({
      id: chat.id,
      sessionId: chat.sessionId,
      status: chat.status,
      guestName: chat.guestName,
      guestEmail: chat.guestEmail,
      guestPhone: chat.guestPhone,
      gig: chat.gig
        ? {
            id: chat.gig.id,
            title: chat.gig.title,
            service: chat.gig.skill?.name,
            photos: chat.gig.beforePhotos ? JSON.parse(chat.gig.beforePhotos) : [],
            address: chat.gig.address,
            totalPrice: chat.gig.totalPrice,
          }
        : null,
      messageCount: chat.messages.length,
      lastMessage: chat.messages.length > 0
        ? chat.messages[chat.messages.length - 1].content.substring(0, 100)
        : null,
      messages: chat.messages.map((m) => ({
        id: m.id,
        role: m.role,
        content: m.content,
        agentName: m.agentName,
        createdAt: m.createdAt,
      })),
      createdAt: chat.createdAt,
      updatedAt: chat.updatedAt,
    })),
    stats: {
      total: chats.length,
      open: chats.filter((c) => c.status === "open").length,
      resolved: chats.filter((c) => c.status === "resolved").length,
      escalated: chats.filter((c) => c.status === "escalated").length,
    },
  });
}

// PATCH /api/admin/support-chats - Update chat status
export async function PATCH(request: NextRequest) {
  const body = await request.json();
  const { chatId, status, agentMessage } = body;

  if (!chatId) {
    return NextResponse.json({ error: "chatId required" }, { status: 400 });
  }

  // Update status
  if (status) {
    await prisma.supportChat.update({
      where: { id: chatId },
      data: { status },
    });
  }

  // Add agent message if provided
  if (agentMessage) {
    await prisma.supportMessage.create({
      data: {
        chatId,
        role: "support",
        content: agentMessage,
        agentName: "Support Agent",
      },
    });
  }

  const updatedChat = await prisma.supportChat.findUnique({
    where: { id: chatId },
    include: {
      messages: {
        orderBy: { createdAt: "asc" },
      },
    },
  });

  return NextResponse.json({ chat: updatedChat });
}
