"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft,
  RefreshCw,
  MapPin,
  Clock,
  DollarSign,
  Image as ImageIcon
} from "lucide-react";

interface Booking {
  id: string;
  title: string;
  status: string;
  address?: string;
  totalPrice?: number;
  createdAt: string;
  skill?: {
    name: string;
    category?: {
      name: string;
    };
  };
  beforePhotos?: string[];
}

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/bookings");
      const data = await res.json();
      // Parse beforePhotos JSON for each booking
      const parsed = (data.bookings || []).map((b: any) => ({
        ...b,
        beforePhotos: b.beforePhotos ? JSON.parse(b.beforePhotos) : [],
      }));
      setBookings(parsed);
    } catch (error) {
      console.error("Failed to load bookings:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "OPEN":
        return <Badge variant="default" className="bg-blue-500">Open</Badge>;
      case "MATCHED":
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">Matched</Badge>;
      case "IN_PROGRESS":
        return <Badge variant="secondary" className="bg-purple-100 text-purple-800">In Progress</Badge>;
      case "COMPLETED":
        return <Badge variant="secondary" className="bg-green-100 text-green-800">Completed</Badge>;
      case "CANCELLED":
        return <Badge variant="destructive">Cancelled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const formatTime = (dateStr: string) => {
    return new Date(dateStr).toLocaleString();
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
              <div>
                <h1 className="text-xl font-bold">Bookings Dashboard</h1>
                <p className="text-sm text-muted-foreground">View all customer bookings</p>
              </div>
            </div>
            <Button variant="outline" onClick={loadBookings} disabled={loading}>
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid md:grid-cols-3 gap-6">
          {/* Booking List */}
          <div className="md:col-span-1">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">All Bookings ({bookings.length})</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                {loading ? (
                  <div className="p-8 text-center text-muted-foreground">
                    Loading...
                  </div>
                ) : bookings.length === 0 ? (
                  <div className="p-8 text-center text-muted-foreground">
                    No bookings found
                  </div>
                ) : (
                  <div className="divide-y max-h-[600px] overflow-y-auto">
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
                            <div className="flex items-center gap-2">
                              <p className="font-medium truncate">{booking.title}</p>
                              {getStatusBadge(booking.status)}
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">
                              {booking.skill?.category?.name}
                            </p>
                            {booking.beforePhotos && booking.beforePhotos.length > 0 && (
                              <p className="text-xs text-primary mt-1 flex items-center gap-1">
                                <ImageIcon className="h-3 w-3" />
                                {booking.beforePhotos.length} photos
                              </p>
                            )}
                          </div>
                          <div className="text-right flex-shrink-0">
                            <p className="text-sm font-medium">${booking.totalPrice || 0}</p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(booking.createdAt).toLocaleDateString()}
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

          {/* Booking Detail */}
          <div className="md:col-span-2">
            {selectedBooking ? (
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        {selectedBooking.title}
                        {getStatusBadge(selectedBooking.status)}
                      </CardTitle>
                      <CardDescription>
                        {selectedBooking.skill?.category?.name} • {selectedBooking.skill?.name}
                      </CardDescription>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">${selectedBooking.totalPrice || 0}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Details */}
                  <div className="grid grid-cols-2 gap-4">
                    {selectedBooking.address && (
                      <div className="flex items-start gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                        <div>
                          <p className="text-sm font-medium">Address</p>
                          <p className="text-sm text-muted-foreground">{selectedBooking.address}</p>
                        </div>
                      </div>
                    )}
                    <div className="flex items-start gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">Created</p>
                        <p className="text-sm text-muted-foreground">{formatTime(selectedBooking.createdAt)}</p>
                      </div>
                    </div>
                  </div>

                  {/* Photos */}
                  {selectedBooking.beforePhotos && selectedBooking.beforePhotos.length > 0 && (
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
                              alt={`Customer photo ${idx + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* No photos message */}
                  {(!selectedBooking.beforePhotos || selectedBooking.beforePhotos.length === 0) && (
                    <div className="text-center py-8 text-muted-foreground border rounded-lg">
                      <ImageIcon className="h-8 w-8 mx-auto mb-2 opacity-50" />
                      <p>No photos uploaded for this booking</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ) : (
              <Card className="h-[400px] flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <ImageIcon className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Select a booking to view details and photos</p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
