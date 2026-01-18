import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

// GET /api/support-chat?sessionId=xxx - Get chat history
export async function GET(request: NextRequest) {
  const sessionId = request.nextUrl.searchParams.get("sessionId");

  if (!sessionId) {
    return NextResponse.json({ error: "sessionId required" }, { status: 400 });
  }

  const chat = await prisma.supportChat.findUnique({
    where: { sessionId },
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
  });

  if (!chat) {
    return NextResponse.json({ messages: [], chat: null });
  }

  return NextResponse.json({
    chat: {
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
          }
        : null,
      createdAt: chat.createdAt,
    },
    messages: chat.messages.map((m) => ({
      id: m.id,
      role: m.role,
      content: m.content,
      agentName: m.agentName,
      createdAt: m.createdAt,
    })),
  });
}

// POST /api/support-chat - Create or add message to chat
export async function POST(request: NextRequest) {
  const body = await request.json();
  const { sessionId, content, role = "user", gigId, guestName, guestEmail, guestPhone } = body;

  if (!sessionId || !content) {
    return NextResponse.json(
      { error: "sessionId and content required" },
      { status: 400 }
    );
  }

  // Find or create chat
  let chat = await prisma.supportChat.findUnique({
    where: { sessionId },
    include: {
      messages: true,
    },
  });

  const isNewChat = !chat;

  if (!chat) {
    chat = await prisma.supportChat.create({
      data: {
        sessionId,
        gigId: gigId || null,
        guestName: guestName || null,
        guestEmail: guestEmail || null,
        guestPhone: guestPhone || null,
        status: "open",
      },
      include: {
        messages: true,
      },
    });
  } else if (guestName || guestEmail || guestPhone) {
    // Update guest info if provided on existing chat
    chat = await prisma.supportChat.update({
      where: { id: chat.id },
      data: {
        guestName: guestName || chat.guestName,
        guestEmail: guestEmail || chat.guestEmail,
        guestPhone: guestPhone || chat.guestPhone,
      },
      include: {
        messages: true,
      },
    });
  }

  // Add message
  const message = await prisma.supportMessage.create({
    data: {
      chatId: chat.id,
      role,
      content,
      agentName: role === "support" ? "SkillMatch Support" : null,
    },
  });

  // Only auto-respond with welcome message for the FIRST user message in a new chat
  let botResponse = null;
  if (role === "user" && isNewChat && chat.messages.length === 0) {
    botResponse = await prisma.supportMessage.create({
      data: {
        chatId: chat.id,
        role: "support",
        content: "Thanks for reaching out! A support specialist will respond shortly. For urgent matters, call us at +140723459863 - we're here to help!",
        agentName: "SkillMatch Bot",
      },
    });
  }

  return NextResponse.json({
    message: {
      id: message.id,
      role: message.role,
      content: message.content,
      createdAt: message.createdAt,
    },
    botResponse: botResponse
      ? {
          id: botResponse.id,
          role: botResponse.role,
          content: botResponse.content,
          agentName: botResponse.agentName,
          createdAt: botResponse.createdAt,
        }
      : null,
    chatId: chat.id,
  });
}
