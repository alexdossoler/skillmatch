"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  CheckCircle2, 
  Clock, 
  MessageSquare, 
  MapPin,
  Phone,
  Bell,
  X,
  Send,
  Loader2
} from "lucide-react";

// Generate or retrieve session ID for this browser
function getSessionId() {
  if (typeof window === "undefined") return "";
  let sessionId = localStorage.getItem("supportSessionId");
  if (!sessionId) {
    sessionId = `chat-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem("supportSessionId", sessionId);
  }
  return sessionId;
}

interface ChatMessage {
  id?: string;
  content: string;
  role: "user" | "support";
  agentName?: string;
  createdAt?: string;
}

interface GuestInfo {
  name: string;
  email: string;
  phone: string;
}

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const bookingId = searchParams.get("id") || "SKM-123456";
  const gigId = searchParams.get("gigId");
  const [showChat, setShowChat] = useState(false);
  const [chatMessage, setChatMessage] = useState("");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState("");
  const [unreadCount, setUnreadCount] = useState(0);
  const [guestInfo, setGuestInfo] = useState<GuestInfo>({ name: "", email: "", phone: "" });
  const [hasProvidedInfo, setHasProvidedInfo] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const lastMessageCountRef = useRef(0);

  // Initialize session ID on client
  useEffect(() => {
    setSessionId(getSessionId());
  }, []);

  // Load chat history when modal opens
  useEffect(() => {
    if (showChat && sessionId) {
      loadChatHistory();
      setUnreadCount(0); // Clear unread when opening chat
    }
  }, [showChat, sessionId, hasProvidedInfo]);

  // Auto-refresh chat every 3 seconds (always running)
  useEffect(() => {
    if (!sessionId) return;
    
    const interval = setInterval(() => {
      loadChatHistoryQuiet();
    }, 3000);
    
    return () => clearInterval(interval);
  }, [sessionId, showChat]);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  // Quiet load (no state reset, just update if new messages)
  const loadChatHistoryQuiet = async () => {
    try {
      const res = await fetch(`/api/support-chat?sessionId=${sessionId}`);
      const data = await res.json();
      if (data.messages && data.messages.length > 0) {
        const newCount = data.messages.length;
        
        // Track unread messages when chat is closed
        if (!showChat && newCount > lastMessageCountRef.current) {
          const newMessages = data.messages.slice(lastMessageCountRef.current);
          const newSupportMessages = newMessages.filter((m: any) => m.role === 'support');
          if (newSupportMessages.length > 0) {
            setUnreadCount(prev => prev + newSupportMessages.length);
          }
        }
        
        setChatMessages(prev => {
          // Only update if there are new messages
          if (newCount !== prev.length) {
            lastMessageCountRef.current = newCount;
            return data.messages.map((m: any) => ({
              id: m.id,
              content: m.content,
              role: m.role,
              agentName: m.agentName,
              createdAt: m.createdAt,
            }));
          }
          return prev;
        });
      }
    } catch (error) {
      console.error("Failed to load chat history:", error);
    }
  };

  const loadChatHistory = async () => {
    try {
      const res = await fetch(`/api/support-chat?sessionId=${sessionId}`);
      const data = await res.json();
      if (data.messages && data.messages.length > 0) {
        setHasProvidedInfo(true); // User already has chat history
        setChatMessages(data.messages.map((m: any) => ({
          id: m.id,
          content: m.content,
          role: m.role,
          agentName: m.agentName,
          createdAt: m.createdAt,
        })));
      }
      // Don't show any welcome message - wait for user to submit info first
    } catch (error) {
      console.error("Failed to load chat history:", error);
    }
  };

  const handleStartChat = async () => {
    if (!guestInfo.name.trim() || !guestInfo.phone.trim()) return;
    
    setHasProvidedInfo(true);
    
    // Show the welcome message once
    setChatMessages([{
      content: "Thanks for reaching out! A support specialist will respond shortly. For urgent matters, call us at +140723459863 - we're here to help!",
      role: "support",
      agentName: "SkillMatch Bot",
    }]);
  };

  const handleSendMessage = async () => {
    if (!chatMessage.trim() || loading) return;
    
    const userMessage = chatMessage.trim();
    setChatMessage("");
    setLoading(true);

    // Add user message optimistically
    setChatMessages(prev => [...prev, { 
      content: userMessage, 
      role: "user" 
    }]);

    try {
      const res = await fetch("/api/support-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId,
          content: userMessage,
          role: "user",
          gigId: gigId || undefined,
          guestName: guestInfo.name || undefined,
          guestEmail: guestInfo.email || undefined,
          guestPhone: guestInfo.phone || undefined,
        }),
      });

      const data = await res.json();

      // Update with actual IDs and add bot response
      if (data.botResponse) {
        setChatMessages(prev => {
          const updated = [...prev];
          // Update last user message with real ID
          if (updated.length > 0 && updated[updated.length - 1].role === "user") {
            updated[updated.length - 1].id = data.message.id;
          }
          // Add bot response
          updated.push({
            id: data.botResponse.id,
            content: data.botResponse.content,
            role: "support",
            agentName: data.botResponse.agentName,
            createdAt: data.botResponse.createdAt,
          });
          return updated;
        });
      }
    } catch (error) {
      console.error("Failed to send message:", error);
      setChatMessages(prev => [...prev, { 
        content: "Sorry, there was an error sending your message. Please try again or call us at +1 (407) 234-59863.", 
        role: "support",
        agentName: "System",
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleCall = () => {
    window.location.href = "tel:+140723459863";
  };

  return (
    <div className="min-h-screen bg-muted/30 relative">
      {/* Header */}
      <div className="bg-green-600 text-white">
        <div className="max-w-4xl mx-auto px-4 py-12 text-center">
          <CheckCircle2 className="h-16 w-16 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-2">You're All Set!</h1>
          <p className="text-green-100 text-lg">
            We're matching you with a pro now.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Left: Booking details */}
          <Card>
            <CardHeader>
              <CardTitle>Booking Details</CardTitle>
              <CardDescription>Confirmation #{bookingId}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b">
                <div>
                  <p className="font-semibold">TV Mount (Standard Drywall)</p>
                  <p className="text-sm text-muted-foreground">Handyman</p>
                </div>
                <Badge variant="secondary">$89</Badge>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="font-medium">123 Main St, Apt 4B</p>
                  <p className="text-sm text-muted-foreground">Austin, TX 78701</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="font-medium">Arriving within 2 hours</p>
                  <p className="text-sm text-muted-foreground">
                    Estimated arrival: 2:30 PM - 4:30 PM
                  </p>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Bell className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="font-medium text-blue-800">We'll text you updates</p>
                    <p className="text-sm text-blue-700">
                      You'll get a text when a pro is assigned and when they're on the way.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Right: What's next */}
          <Card>
            <CardHeader>
              <CardTitle>What's Next</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                    1
                  </div>
                  <div>
                    <p className="font-medium">Pro assigned (~15 min)</p>
                    <p className="text-sm text-muted-foreground">
                      We're matching you with the best available pro in your area.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-muted text-muted-foreground rounded-full flex items-center justify-center flex-shrink-0">
                    2
                  </div>
                  <div>
                    <p className="font-medium">Pro on the way</p>
                    <p className="text-sm text-muted-foreground">
                      You'll get a text with the pro's name, photo, and ETA.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-muted text-muted-foreground rounded-full flex items-center justify-center flex-shrink-0">
                    3
                  </div>
                  <div>
                    <p className="font-medium">Pro arrives & completes job</p>
                    <p className="text-sm text-muted-foreground">
                      They'll check in, complete the work, and take completion photos.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-muted text-muted-foreground rounded-full flex items-center justify-center flex-shrink-0">
                    4
                  </div>
                  <div>
                    <p className="font-medium">Review & pay</p>
                    <p className="text-sm text-muted-foreground">
                      Verify the work, approve, and payment is processed.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t">
                <p className="font-medium mb-3">Need help?</p>
                <div className="flex gap-3">
                  <Button variant="outline" className="flex-1 relative" onClick={() => setShowChat(true)}>
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Chat
                    {unreadCount > 0 && (
                      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                        {unreadCount}
                      </span>
                    )}
                  </Button>
                  <Button variant="outline" className="flex-1" onClick={handleCall}>
                    <Phone className="h-4 w-4 mr-2" />
                    Call
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bottom actions */}
        <div className="mt-8 text-center space-y-4">
          <Link href="/">
            <Button variant="outline">Back to Home</Button>
          </Link>
          <p className="text-sm text-muted-foreground">
            Confirmation sent to your email and phone
          </p>
        </div>
      </div>

      {/* Chat Modal */}
      {showChat && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4">
          <div className="bg-background rounded-t-2xl sm:rounded-2xl w-full max-w-md shadow-2xl flex flex-col max-h-[80vh]">
            {/* Chat Header */}
            <div className="flex items-center justify-between p-4 border-b">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <MessageSquare className="h-5 w-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-semibold">SkillMatch Support</p>
                  <p className="text-xs text-green-600">● Online</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setShowChat(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>

            {/* Chat Messages or Info Form */}
            {!hasProvidedInfo ? (
              <div className="flex-1 overflow-y-auto p-4 min-h-[300px]">
                <div className="space-y-4">
                  <div className="text-center mb-6">
                    <p className="text-sm text-muted-foreground">
                      Please provide your contact info to start chatting
                    </p>
                  </div>
                  <div className="space-y-3">
                    <Input
                      placeholder="Your name *"
                      value={guestInfo.name}
                      onChange={(e) => setGuestInfo(prev => ({ ...prev, name: e.target.value }))}
                    />
                    <Input
                      placeholder="Email (optional)"
                      type="email"
                      value={guestInfo.email}
                      onChange={(e) => setGuestInfo(prev => ({ ...prev, email: e.target.value }))}
                    />
                    <Input
                      placeholder="Phone number *"
                      type="tel"
                      value={guestInfo.phone}
                      onChange={(e) => setGuestInfo(prev => ({ ...prev, phone: e.target.value }))}
                    />
                    <Button 
                      className="w-full" 
                      onClick={handleStartChat}
                      disabled={!guestInfo.name.trim() || !guestInfo.phone.trim()}
                    >
                      Start Chat
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-[300px]">
                  {chatMessages.map((msg, i) => (
                    <div key={msg.id || i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                        msg.role === 'user' 
                          ? 'bg-primary text-primary-foreground rounded-br-md' 
                          : 'bg-muted rounded-bl-md'
                      }`}>
                        {msg.role === 'support' && msg.agentName && (
                          <p className="text-xs text-muted-foreground mb-1">{msg.agentName}</p>
                        )}
                        <p className="text-sm">{msg.content}</p>
                      </div>
                    </div>
                  ))}
                  {loading && (
                    <div className="flex justify-start">
                      <div className="bg-muted rounded-2xl rounded-bl-md px-4 py-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Chat Input */}
                <div className="p-4 border-t">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Type a message..."
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                      className="flex-1"
                    />
                    <Button onClick={handleSendMessage} size="icon">
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2 text-center">
                    Or call us at <a href="tel:+140723459863" className="text-primary font-medium">+1 (407) 234-59863</a>
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><Loader2 className="h-8 w-8 animate-spin" /></div>}>
      <ConfirmationContent />
    </Suspense>
  );
}
