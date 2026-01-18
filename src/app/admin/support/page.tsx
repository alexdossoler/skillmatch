"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  MessageSquare, 
  ArrowLeft,
  Send,
  CheckCircle,
  AlertCircle,
  Clock,
  RefreshCw,
  User,
  Phone,
  Mail,
  Image as ImageIcon,
  MapPin,
  DollarSign
} from "lucide-react";

interface SupportMessage {
  id: string;
  role: "user" | "support";
  content: string;
  agentName?: string;
  createdAt: string;
}

interface Booking {
  id: string;
  title: string;
  status: string;
  address?: string;
  totalPrice?: number;
  createdAt: string;
  beforePhotos?: string[];
  skill?: {
    name: string;
    category?: { name: string };
  };
}

interface SupportChat {
  id: string;
  sessionId: string;
  status: "open" | "resolved" | "escalated";
  guestName?: string;
  guestEmail?: string;
  guestPhone?: string;
  gig?: {
    id: string;
    title: string;
    service: string;
    photos?: string[];
    address?: string;
    totalPrice?: number;
  };
  messageCount: number;
  lastMessage?: string;
  messages: SupportMessage[];
  createdAt: string;
  updatedAt: string;
}

interface Stats {
  total: number;
  open: number;
  resolved: number;
  escalated: number;
}

export default function AdminSupportPage() {
  const [chats, setChats] = useState<SupportChat[]>([]);
  const [stats, setStats] = useState<Stats>({ total: 0, open: 0, resolved: 0, escalated: 0 });
  const [selectedChat, setSelectedChat] = useState<SupportChat | null>(null);
  const [loading, setLoading] = useState(true);
  const [replyMessage, setReplyMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [filter, setFilter] = useState<string>("all");
  const [unreadChats, setUnreadChats] = useState<Set<string>>(new Set());
  const [lastMessageCounts, setLastMessageCounts] = useState<Record<string, number>>({});
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [activeTab, setActiveTab] = useState<string>("chats");

  useEffect(() => {
    loadChats();
    loadBookings();
  }, [filter]);

  const loadBookings = async () => {
    try {
      const res = await fetch("/api/bookings");
      const data = await res.json();
      const parsed = (data.bookings || []).map((b: any) => ({
        ...b,
        beforePhotos: b.beforePhotos ? JSON.parse(b.beforePhotos) : [],
      }));
      setBookings(parsed);
    } catch (error) {
      console.error("Failed to load bookings:", error);
    }
  };

  // Auto-refresh every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      loadChatsQuiet();
      loadBookings();
    }, 5000);
    return () => clearInterval(interval);
  }, [filter, selectedChat?.id]);

  // Quiet load (no loading spinner)
  const loadChatsQuiet = async () => {
    try {
      const url = filter === "all" 
        ? "/api/admin/support-chats"
        : `/api/admin/support-chats?status=${filter}`;
      const res = await fetch(url);
      const data = await res.json();
      
      // Check for new user messages
      if (data.chats) {
        const newUnread = new Set(unreadChats);
        data.chats.forEach((chat: SupportChat) => {
          const lastCount = lastMessageCounts[chat.id] || 0;
          if (chat.messageCount > lastCount) {
            // Check if new messages are from user
            const newMessages = chat.messages.slice(lastCount);
            const hasNewUserMessage = newMessages.some(m => m.role === 'user');
            if (hasNewUserMessage && selectedChat?.id !== chat.id) {
              newUnread.add(chat.id);
            }
          }
        });
        setUnreadChats(newUnread);
        
        // Update message counts
        const counts: Record<string, number> = {};
        data.chats.forEach((chat: SupportChat) => {
          counts[chat.id] = chat.messageCount;
        });
        setLastMessageCounts(counts);
      }
      
      setChats(data.chats || []);
      setStats(data.stats || { total: 0, open: 0, resolved: 0, escalated: 0 });
      
      // Update selected chat if it exists
      if (selectedChat) {
        const updated = data.chats?.find((c: SupportChat) => c.id === selectedChat.id);
        if (updated) {
          setSelectedChat(updated);
        }
      }
    } catch (error) {
      console.error("Failed to load chats:", error);
    }
  };

  // Mark chat as read when selected
  const handleSelectChat = (chat: SupportChat) => {
    setSelectedChat(chat);
    setUnreadChats(prev => {
      const newSet = new Set(prev);
      newSet.delete(chat.id);
      return newSet;
    });
  };

  const loadChats = async () => {
    setLoading(true);
    try {
      const url = filter === "all" 
        ? "/api/admin/support-chats"
        : `/api/admin/support-chats?status=${filter}`;
      const res = await fetch(url);
      const data = await res.json();
      setChats(data.chats || []);
      setStats(data.stats || { total: 0, open: 0, resolved: 0, escalated: 0 });
    } catch (error) {
      console.error("Failed to load chats:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSendReply = async () => {
    if (!replyMessage.trim() || !selectedChat || sending) return;

    setSending(true);
    try {
      const res = await fetch("/api/admin/support-chats", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chatId: selectedChat.id,
          agentMessage: replyMessage,
        }),
      });
      
      const data = await res.json();
      setReplyMessage("");
      
      // Refresh the selected chat
      if (data.chat) {
        setSelectedChat({
          ...selectedChat,
          messages: data.chat.messages,
        });
      }
      
      loadChats();
    } catch (error) {
      console.error("Failed to send reply:", error);
    } finally {
      setSending(false);
    }
  };

  const handleUpdateStatus = async (chatId: string, status: string) => {
    try {
      await fetch("/api/admin/support-chats", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chatId, status }),
      });
      loadChats();
      if (selectedChat?.id === chatId) {
        setSelectedChat({ ...selectedChat, status: status as any });
      }
    } catch (error) {
      console.error("Failed to update status:", error);
    }
  };

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return "Just now";
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "open":
        return <Badge variant="default" className="bg-blue-500">Open</Badge>;
      case "resolved":
        return <Badge variant="secondary" className="bg-green-100 text-green-800">Resolved</Badge>;
      case "escalated":
        return <Badge variant="destructive">Escalated</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <div className="bg-background border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>
              <div className="flex items-center gap-3">
                <div>
                  <h1 className="text-xl font-bold">Support Dashboard</h1>
                  <p className="text-sm text-muted-foreground">Manage customer support chats</p>
                </div>
                {unreadChats.size > 0 && (
                  <span className="bg-red-500 text-white text-sm font-bold rounded-full h-6 min-w-6 px-2 flex items-center justify-center">
                    {unreadChats.size}
                  </span>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Link href="/admin/applications">
                <Button variant="outline">
                  <User className="h-4 w-4 mr-2" />
                  Pro Applications
                </Button>
              </Link>
              <Button variant="outline" onClick={loadChats} disabled={loading}>
                <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <MessageSquare className="h-8 w-8 text-muted-foreground" />
                <div>
                  <p className="text-2xl font-bold">{stats.total}</p>
                  <p className="text-sm text-muted-foreground">Total Chats</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-blue-200 bg-blue-50">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <Clock className="h-8 w-8 text-blue-600" />
                <div>
                  <p className="text-2xl font-bold text-blue-800">{stats.open}</p>
                  <p className="text-sm text-blue-600">Open</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-green-200 bg-green-50">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <CheckCircle className="h-8 w-8 text-green-600" />
                <div>
                  <p className="text-2xl font-bold text-green-800">{stats.resolved}</p>
                  <p className="text-sm text-green-600">Resolved</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-red-200 bg-red-50">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <AlertCircle className="h-8 w-8 text-red-600" />
                <div>
                  <p className="text-2xl font-bold text-red-800">{stats.escalated}</p>
                  <p className="text-sm text-red-600">Escalated</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Tabs: Chats vs Bookings */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
          <TabsList>
            <TabsTrigger value="chats" className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              Support Chats
              {unreadChats.size > 0 && (
                <span className="bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {unreadChats.size}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="bookings" className="flex items-center gap-2">
              <ImageIcon className="h-4 w-4" />
              Bookings & Photos ({bookings.length})
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Bookings Tab */}
        {activeTab === "bookings" && (
          <div className="grid md:grid-cols-3 gap-6">
            {/* Booking List */}
            <div className="md:col-span-1">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Recent Bookings</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  {bookings.length === 0 ? (
                    <div className="p-8 text-center text-muted-foreground">
                      No bookings yet
                    </div>
                  ) : (
                    <div className="divide-y max-h-[500px] overflow-y-auto">
                      {bookings.map((booking) => (
                        <button
                          key={booking.id}
                          onClick={() => setSelectedBooking(booking)}
                          className={`w-full p-4 text-left hover:bg-muted/50 transition-colors ${
                            selectedBooking?.id === booking.id ? 'bg-muted' : ''
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1 min-w-0">
                              <p className="font-medium truncate">{booking.title}</p>
                              <p className="text-xs text-muted-foreground">{booking.skill?.category?.name}</p>
                              {booking.beforePhotos && booking.beforePhotos.length > 0 && (
                                <p className="text-xs text-primary mt-1 flex items-center gap-1">
                                  <ImageIcon className="h-3 w-3" />
                                  {booking.beforePhotos.length} photos
                                </p>
                              )}
                            </div>
                            <div className="text-right flex-shrink-0">
                              <p className="text-sm font-medium">${booking.totalPrice || 0}</p>
                              <Badge variant={booking.status === "OPEN" ? "default" : "secondary"} className="text-xs">
                                {booking.status}
                              </Badge>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Booking Detail */}
            <div className="md:col-span-2">
              {selectedBooking ? (
                <Card>
                  <CardHeader>
                    <CardTitle>{selectedBooking.title}</CardTitle>
                    <CardDescription>
                      {selectedBooking.skill?.category?.name} • ${selectedBooking.totalPrice}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {selectedBooking.address && (
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        {selectedBooking.address}
                      </div>
                    )}
                    
                    {/* Photos */}
                    {selectedBooking.beforePhotos && selectedBooking.beforePhotos.length > 0 ? (
                      <div>
                        <h3 className="font-medium mb-3 flex items-center gap-2">
                          <ImageIcon className="h-4 w-4" />
                          Customer Photos ({selectedBooking.beforePhotos.length})
                        </h3>
                        <div className="grid grid-cols-3 gap-3">
                          {selectedBooking.beforePhotos.map((photo, idx) => (
                            <a 
                              key={idx} 
                              href={photo} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="block aspect-square rounded-lg overflow-hidden border hover:opacity-80 transition-opacity"
                            >
                              <img 
                                src={photo} 
                                alt={`Photo ${idx + 1}`}
                                className="w-full h-full object-cover"
                              />
                            </a>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-8 text-muted-foreground border rounded-lg">
                        <ImageIcon className="h-8 w-8 mx-auto mb-2 opacity-50" />
                        <p>No photos uploaded</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ) : (
                <Card className="h-[400px] flex items-center justify-center">
                  <div className="text-center text-muted-foreground">
                    <ImageIcon className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Select a booking to view photos</p>
                  </div>
                </Card>
              )}
            </div>
          </div>
        )}

        {/* Chats Tab */}
        {activeTab === "chats" && (
        <div className="grid md:grid-cols-3 gap-6">
          {/* Chat List */}
          <div className="md:col-span-1">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Conversations</CardTitle>
                <Tabs value={filter} onValueChange={setFilter} className="w-full">
                  <TabsList className="grid grid-cols-4 w-full">
                    <TabsTrigger value="all">All</TabsTrigger>
                    <TabsTrigger value="open">Open</TabsTrigger>
                    <TabsTrigger value="escalated">⚠️</TabsTrigger>
                    <TabsTrigger value="resolved">✓</TabsTrigger>
                  </TabsList>
                </Tabs>
              </CardHeader>
              <CardContent className="p-0">
                {loading ? (
                  <div className="p-8 text-center text-muted-foreground">
                    Loading...
                  </div>
                ) : chats.length === 0 ? (
                  <div className="p-8 text-center text-muted-foreground">
                    No chats found
                  </div>
                ) : (
                  <div className="divide-y max-h-[500px] overflow-y-auto">
                    {chats.map((chat) => (
                      <button
                        key={chat.id}
                        onClick={() => handleSelectChat(chat)}
                        className={`w-full p-4 text-left hover:bg-muted/50 transition-colors ${
                          selectedChat?.id === chat.id ? 'bg-muted' : ''
                        } ${unreadChats.has(chat.id) ? 'bg-blue-50' : ''}`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="font-medium truncate">
                                {chat.guestName || `Session ${chat.sessionId.slice(-6)}`}
                              </p>
                              {getStatusBadge(chat.status)}
                              {unreadChats.has(chat.id) && (
                                <span className="bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center flex-shrink-0">
                                  !
                                </span>
                              )}
                            </div>
                            {chat.gig && (
                              <p className="text-xs text-primary mt-1">{chat.gig.service}</p>
                            )}
                            <p className="text-sm text-muted-foreground mt-1 truncate">
                              {chat.lastMessage || "No messages"}
                            </p>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <p className="text-xs text-muted-foreground">
                              {formatTime(chat.updatedAt)}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                              {chat.messageCount} msgs
                            </p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Chat Detail */}
          <div className="md:col-span-2">
            {selectedChat ? (
              <Card className="flex flex-col h-[600px]">
                {/* Chat Header */}
                <CardHeader className="border-b pb-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <User className="h-5 w-5" />
                        {selectedChat.guestName || `Session ${selectedChat.sessionId.slice(-6)}`}
                        {getStatusBadge(selectedChat.status)}
                      </CardTitle>
                      <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                        {selectedChat.guestPhone && (
                          <span className="flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            {selectedChat.guestPhone}
                          </span>
                        )}
                        {selectedChat.guestEmail && (
                          <span className="flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            {selectedChat.guestEmail}
                          </span>
                        )}
                      </div>
                      {selectedChat.gig && (
                        <div className="mt-2">
                          <p className="text-sm text-primary">
                            Booking: {selectedChat.gig.title} ({selectedChat.gig.service})
                          </p>
                          {selectedChat.gig.address && (
                            <p className="text-xs text-muted-foreground">{selectedChat.gig.address}</p>
                          )}
                          {selectedChat.gig.totalPrice && (
                            <p className="text-xs text-muted-foreground">${selectedChat.gig.totalPrice}</p>
                          )}
                          {/* Customer Photos */}
                          {selectedChat.gig.photos && selectedChat.gig.photos.length > 0 && (
                            <div className="mt-2">
                              <p className="text-xs font-medium text-muted-foreground mb-1">Customer Photos:</p>
                              <div className="flex gap-2 flex-wrap">
                                {selectedChat.gig.photos.map((photo, idx) => (
                                  <a 
                                    key={idx} 
                                    href={photo} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="block"
                                  >
                                    <img 
                                      src={photo} 
                                      alt={`Customer photo ${idx + 1}`}
                                      className="w-16 h-16 object-cover rounded border hover:opacity-80 transition-opacity"
                                    />
                                  </a>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2">
                      {selectedChat.status === "open" && (
                        <>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleUpdateStatus(selectedChat.id, "escalated")}
                          >
                            Escalate
                          </Button>
                          <Button 
                            size="sm" 
                            variant="default"
                            className="bg-green-600 hover:bg-green-700"
                            onClick={() => handleUpdateStatus(selectedChat.id, "resolved")}
                          >
                            Resolve
                          </Button>
                        </>
                      )}
                      {selectedChat.status === "escalated" && (
                        <Button 
                          size="sm" 
                          variant="default"
                          className="bg-green-600 hover:bg-green-700"
                          onClick={() => handleUpdateStatus(selectedChat.id, "resolved")}
                        >
                          Resolve
                        </Button>
                      )}
                      {selectedChat.status === "resolved" && (
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleUpdateStatus(selectedChat.id, "open")}
                        >
                          Reopen
                        </Button>
                      )}
                    </div>
                  </div>
                </CardHeader>

                {/* Messages */}
                <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
                  {selectedChat.messages.map((msg) => (
                    <div 
                      key={msg.id} 
                      className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'}`}
                    >
                      <div className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                        msg.role === 'user' 
                          ? 'bg-muted rounded-bl-md' 
                          : 'bg-primary text-primary-foreground rounded-br-md'
                      }`}>
                        {msg.role === 'support' && msg.agentName && (
                          <p className="text-xs opacity-70 mb-1">{msg.agentName}</p>
                        )}
                        <p className="text-sm">{msg.content}</p>
                        <p className="text-xs opacity-50 mt-1">
                          {formatTime(msg.createdAt)}
                        </p>
                      </div>
                    </div>
                  ))}
                </CardContent>

                {/* Reply Input */}
                <div className="p-4 border-t">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Type a reply..."
                      value={replyMessage}
                      onChange={(e) => setReplyMessage(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSendReply()}
                      disabled={sending}
                    />
                    <Button onClick={handleSendReply} disabled={sending || !replyMessage.trim()}>
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ) : (
              <Card className="h-[600px] flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Select a conversation to view</p>
                </div>
              </Card>
            )}
          </div>
        </div>
        )}
      </div>
    </div>
  );
}
